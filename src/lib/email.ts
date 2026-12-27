/**
 * Shared runtime-agnostic email helper for /contact and /book Server Actions.
 *
 * - Reads secrets from process.env (Node / Vercel / Workers nodejs_compat)
 *   with safe fallback to @opennextjs/cloudflare getCloudflareContext({ async: true }).
 * - Sends via Resend REST API with optional base64 image attachments.
 * - Never logs raw client PII or binary attachment bytes in demo mode.
 */

export interface EmailAttachment {
  filename: string;
  /** Base64-encoded file payload for Resend REST API. */
  content: string;
}

export interface ShopEmailPayload {
  subject: string;
  replyTo: string;
  html: string;
  text: string;
  attachments?: EmailAttachment[];
  /** Non-PII metadata for operational logs (e.g. route, style, size). */
  meta: Record<string, string | number | boolean>;
}

export interface SendEmailResult {
  ok: boolean;
  mode: "sent" | "demo";
  error?: string;
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function readServerEnv(name: string): Promise<string | undefined> {
  if (typeof process !== "undefined" && process.env && process.env[name]) {
    return process.env[name];
  }

  try {
    const cf = await import("@opennextjs/cloudflare");
    if (typeof cf.getCloudflareContext === "function") {
      const ctx = await cf.getCloudflareContext({ async: true });
      const env = ctx?.env as Record<string, unknown> | undefined;
      const val = env?.[name];
      if (typeof val === "string" && val.length > 0) {
        return val;
      }
    }
  } catch {
    // Not running inside Cloudflare Workers context (e.g. local Node / Vitest).
  }

  return undefined;
}

export async function sendShopEmail(payload: ShopEmailPayload): Promise<SendEmailResult> {
  const apiKey = await readServerEnv("RESEND_API_KEY");
  const toEmail =
    (await readServerEnv("RESEND_TO_EMAIL")) ||
    (await readServerEnv("CONTACT_TO_EMAIL"));
  const fromAddress =
    (await readServerEnv("RESEND_FROM_EMAIL")) ||
    "Bleeding Ink Website <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    console.info("[mailer:demo] email delivery not configured; recorded submission metadata:", {
      when: new Date().toISOString(),
      attachments: payload.attachments?.length ?? 0,
      ...payload.meta,
    });
    return { ok: true, mode: "demo" };
  }

  try {
    const bodyObj: Record<string, unknown> = {
      from: fromAddress,
      to: toEmail,
      reply_to: payload.replyTo,
      subject: payload.subject,
      html: payload.html,
      text: payload.text,
    };

    if (payload.attachments && payload.attachments.length > 0) {
      bodyObj.attachments = payload.attachments;
    }

    const resp = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bodyObj),
    });

    if (!resp.ok) {
      const body = await resp.text();
      console.error("[mailer] Resend API error:", resp.status, body.slice(0, 300));
      return {
        ok: false,
        mode: "sent",
        error: "We could not deliver your request right now — please try again or call the shop directly.",
      };
    }

    return { ok: true, mode: "sent" };
  } catch (err) {
    console.error("[mailer] Unexpected send error:", err instanceof Error ? err.message : "unknown");
    return {
      ok: false,
      mode: "sent",
      error: "Something went wrong on our end — please try again or call the shop directly.",
    };
  }
}
