"use server";

/**
 * Server action for the general contact form on /contact.
 *
 * Uses the shared Resend REST mailer (works in both Node and Cloudflare Workers),
 * includes a hidden honeypot anti-spam trap, and avoids logging PII in demo mode.
 */

import { DEPOSIT_MIN, DEPOSIT_POLICY } from "@/lib/constants";
import { escapeHtml, sendShopEmail } from "@/lib/email";
import { getClientIp, verifyTurnstileToken } from "@/lib/turnstile";

export interface ContactResult {
  ok: boolean;
  error?: string;
  preview?: { name: string; email: string; subject: string; message: string };
}

export async function submitContact(formData: FormData): Promise<ContactResult> {
  // Honeypot anti-spam trap
  const trap = String(formData.get("website") ?? "").trim();
  if (trap.length > 0) {
    return { ok: true };
  }

  // Env-gated Cloudflare Turnstile verification (disabled mode when secret is unset)
  const rawTurnstile = formData.get("cf-turnstile-response");
  const turnstileToken = typeof rawTurnstile === "string" ? rawTurnstile : "";
  const clientIp = await getClientIp();
  const verification = await verifyTurnstileToken({
    token: turnstileToken,
    expectedAction: "contact",
    clientIp,
  });
  if (!verification.ok) {
    return { ok: false, error: verification.error ?? "Verification failed. Please try again." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const subject = String(formData.get("subject") ?? "General inquiry").trim().slice(0, 120) || "General inquiry";
  const message = String(formData.get("message") ?? "").trim();

  if (!name || name.length < 2 || name.length > 120) {
    return { ok: false, error: "Please give us your name (2-120 characters)." };
  }
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please give us a valid email address." };
  }
  if (!message || message.length < 10) {
    return { ok: false, error: "Tell us a little more about what you have in mind (10+ characters)." };
  }
  if (message.length > 4000) {
    return { ok: false, error: "Message is too long. Please keep it under 4,000 characters." };
  }

  const subjectLine = `[Bleeding Ink] ${subject} - ${name}`;
  const html = `
    <h2>New Contact Form Submission</h2>
    <table style="border-collapse: collapse;">
      <tr><td style="padding: 4px 12px 4px 0;"><strong>Name</strong></td><td>${escapeHtml(name)}</td></tr>
      <tr><td style="padding: 4px 12px 4px 0;"><strong>Email</strong></td><td>${escapeHtml(email)}</td></tr>
      ${phone ? `<tr><td style="padding: 4px 12px 4px 0;"><strong>Phone</strong></td><td>${escapeHtml(phone.slice(0, 30))}</td></tr>` : ""}
      <tr><td style="padding: 4px 12px 4px 0;"><strong>Subject</strong></td><td>${escapeHtml(subject)}</td></tr>
    </table>
    <h3>Message</h3>
    <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
    <hr>
    <p style="color: #666; font-size: 12px;">
      Sent from bleedinginktattoo.com/contact. Deposit reminder: $${DEPOSIT_MIN} ${DEPOSIT_POLICY}.
    </p>
  `;

  const text = [
    "New Contact Form Submission",
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone.slice(0, 30)}` : null,
    `Subject: ${subject}`,
    "",
    "Message:",
    message,
    "",
    `Deposit reminder: $${DEPOSIT_MIN} ${DEPOSIT_POLICY}.`,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  const sent = await sendShopEmail({
    subject: subjectLine,
    replyTo: email,
    html,
    text,
    meta: {
      route: "/contact",
      subject,
      hasPhone: Boolean(phone),
      messageLength: message.length,
    },
  });

  if (!sent.ok) {
    return { ok: false, error: sent.error };
  }

  return { ok: true, preview: { name, email, subject, message } };
}
