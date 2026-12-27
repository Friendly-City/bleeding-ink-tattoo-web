/**
 * Cloudflare Turnstile server-side Siteverify helper.
 *
 * - Returns { ok: true, mode: "disabled" } when TURNSTILE_SECRET is unset
 *   so local dev and preview deployments run cleanly with zero friction.
 * - Fails closed when TURNSTILE_SECRET is configured:
 *   requires non-empty TURNSTILE_HOSTNAMES allowlist, token length 1..2048,
 *   Siteverify HTTP 2xx JSON, success === true, exact action match, and
 *   lowercased hostname membership in TURNSTILE_HOSTNAMES.
 */

import { readServerEnv } from "@/lib/email";

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const MAX_TOKEN_LENGTH = 2048;

export interface VerifyTurnstileParams {
  token: string;
  expectedAction: "contact" | "consultation";
  clientIp?: string;
}

export interface TurnstileVerificationResult {
  ok: boolean;
  mode: "disabled" | "verified" | "rejected";
  error?: string;
}

interface SiteverifyResponse {
  success?: unknown;
  action?: unknown;
  hostname?: unknown;
}

export async function getClientIp(): Promise<string | undefined> {
  try {
    const { headers } = await import("next/headers");
    const hdrs = await headers();
    const cfIp = hdrs.get("cf-connecting-ip")?.trim();
    if (cfIp) return cfIp;

    const forwarded = hdrs.get("x-forwarded-for")?.split(",")[0]?.trim();
    return forwarded || undefined;
  } catch {
    // Outside a Next.js request context (e.g. Vitest unit tests).
    return undefined;
  }
}

export async function verifyTurnstileToken(
  params: VerifyTurnstileParams
): Promise<TurnstileVerificationResult> {
  const secret = (await readServerEnv("TURNSTILE_SECRET"))?.trim();
  if (!secret) {
    return { ok: true, mode: "disabled" };
  }

  const rawHostnames = (await readServerEnv("TURNSTILE_HOSTNAMES")) ?? "";
  const expectedHostnames = new Set(
    rawHostnames
      .split(",")
      .map((hostname) => hostname.trim().toLowerCase())
      .filter(Boolean)
  );

  if (expectedHostnames.size === 0) {
    return {
      ok: false,
      mode: "rejected",
      error: "Verification is temporarily unavailable — please call the shop directly.",
    };
  }

  if (
    typeof params.token !== "string" ||
    params.token.trim().length === 0 ||
    params.token.length > MAX_TOKEN_LENGTH
  ) {
    return {
      ok: false,
      mode: "rejected",
      error: "Please complete the verification check and try again.",
    };
  }

  const body = new URLSearchParams({
    secret,
    response: params.token,
    ...(params.clientIp ? { remoteip: params.clientIp } : {}),
  });

  let result: SiteverifyResponse;
  try {
    const resp = await fetch(SITEVERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      signal: AbortSignal.timeout(10_000),
      body,
    });
    if (!resp.ok) {
      return {
        ok: false,
        mode: "rejected",
        error: "Verification failed — please try again or call the shop directly.",
      };
    }
    const parsed: unknown = await resp.json();
    if (!parsed || typeof parsed !== "object") {
      return {
        ok: false,
        mode: "rejected",
        error: "Verification failed — please try again or call the shop directly.",
      };
    }
    result = parsed as SiteverifyResponse;
  } catch {
    return {
      ok: false,
      mode: "rejected",
      error: "Verification failed — please try again or call the shop directly.",
    };
  }

  const hostname = typeof result.hostname === "string" ? result.hostname.toLowerCase() : "";
  if (
    result.success !== true ||
    result.action !== params.expectedAction ||
    !expectedHostnames.has(hostname)
  ) {
    return {
      ok: false,
      mode: "rejected",
      error: "Verification failed — please refresh the check and try again.",
    };
  }

  return { ok: true, mode: "verified" };
}
