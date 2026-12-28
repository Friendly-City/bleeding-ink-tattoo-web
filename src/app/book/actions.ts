"use server";

/**
 * Server action for the consultation request form on /book.
 *
 * Validates all required fields (including size & placement), checks a hidden
 * honeypot against bots, validates up to 3 reference/coverup images (JPEG/PNG/WebP),
 * and delivers via the shared Resend REST mailer.
 */

import { DEPOSIT_MIN, DEPOSIT_POLICY } from "@/lib/constants";
import { escapeHtml, sendShopEmail, type EmailAttachment } from "@/lib/email";
import { getClientIp, verifyTurnstileToken } from "@/lib/turnstile";

const ALLOWED_SIZES = new Set(["small", "medium", "large", "xl", "unsure"]);
const ALLOWED_PLACEMENTS = new Set([
  "forearm",
  "upper-arm",
  "shoulder",
  "back",
  "chest",
  "ribs",
  "leg",
  "wrist",
  "neck",
  "other",
]);
const ALLOWED_ARTISTS = new Set(["no-preference", "isiah-jackson", "courtney-fetzer"]);
const ALLOWED_FIRST = new Set(["no", "yes", "first-with-shop"]);
const ALLOWED_IMAGE_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_ATTACHMENTS = 3;
const MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB per compressed file
const MAX_TOTAL_BYTES = 4.5 * 1024 * 1024;

export interface BookResult {
  ok: boolean;
  error?: string;
}

function sanitizeFilename(raw: string, index: number, mime: string): string {
  const ext = mime === "image/png" ? "png" : mime === "image/webp" ? "webp" : "jpg";
  const stem = raw
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-zA-Z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return `${stem || `reference-${index + 1}`}.${ext}`;
}

export async function submitConsultation(formData: FormData): Promise<BookResult> {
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
    expectedAction: "consultation",
    clientIp,
  });
  if (!verification.ok) {
    return { ok: false, error: verification.error ?? "Verification failed — please try again." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const instagram = String(formData.get("instagram") ?? "").trim();
  const idea = String(formData.get("idea") ?? "").trim();
  const size = String(formData.get("size") ?? "").trim();
  const placement = String(formData.get("placement") ?? "").trim();
  const dates = String(formData.get("dates") ?? "").trim();
  const rawArtist = String(formData.get("artist") ?? "no-preference").trim();
  const rawFirst = String(formData.get("firstTattoo") ?? "no").trim();
  const isCoverup = String(formData.get("isCoverup") ?? "") === "yes";
  const referencePiece = String(formData.get("referencePiece") ?? "").trim().slice(0, 120);

  const artistPreference = ALLOWED_ARTISTS.has(rawArtist) ? rawArtist : "no-preference";
  const firstTattoo = ALLOWED_FIRST.has(rawFirst) ? rawFirst : "no";

  if (!name || name.length < 2 || name.length > 120) {
    return { ok: false, error: "Please enter your name (2–120 characters)." };
  }
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (!phone || phone.replace(/\D/g, "").length < 10 || phone.length > 30) {
    return { ok: false, error: "Please provide a 10-digit phone number so we can call or text you back." };
  }
  if (!idea || idea.length < 20) {
    return { ok: false, error: "Tell us a bit more about your idea (at least 20 characters) so we can prepare." };
  }
  if (idea.length > 4000) {
    return { ok: false, error: "Please keep your tattoo description under 4,000 characters." };
  }
  if (!ALLOWED_SIZES.has(size)) {
    return { ok: false, error: "Please select an approximate tattoo size." };
  }
  if (!ALLOWED_PLACEMENTS.has(placement)) {
    return { ok: false, error: "Please select a tattoo placement." };
  }

  // Validate optional reference / existing-tattoo photo uploads
  const rawFiles = formData
    .getAll("references")
    .filter((entry): entry is File => typeof File !== "undefined" && entry instanceof File && entry.size > 0);

  if (rawFiles.length > MAX_ATTACHMENTS) {
    return { ok: false, error: `Please attach at most ${MAX_ATTACHMENTS} reference photos.` };
  }

  const attachments: EmailAttachment[] = [];
  let totalBytes = 0;

  for (let i = 0; i < rawFiles.length; i++) {
    const file = rawFiles[i]!;
    if (!ALLOWED_IMAGE_MIME.has(file.type)) {
      return { ok: false, error: "Reference photos must be JPG, PNG, or WebP images." };
    }
    if (file.size > MAX_FILE_BYTES) {
      return { ok: false, error: "Each reference photo must be under 2 MB." };
    }
    totalBytes += file.size;
    if (totalBytes > MAX_TOTAL_BYTES) {
      return { ok: false, error: "Total reference photo upload size must stay under 4.5 MB." };
    }
    const bytes = await file.arrayBuffer();
    attachments.push({
      filename: sanitizeFilename(file.name, i, file.type),
      content: Buffer.from(bytes).toString("base64"),
    });
  }

  const tag = isCoverup ? "Coverup Consultation" : "Consultation";
  const subject = `[Bleeding Ink ${tag}] ${placement} (${size}) — ${name}`;

  const html = `
    <h2>New Tattoo ${escapeHtml(tag)} Request</h2>
    <table style="border-collapse: collapse;">
      <tr><td style="padding: 4px 12px 4px 0;"><strong>Name</strong></td><td>${escapeHtml(name)}</td></tr>
      <tr><td style="padding: 4px 12px 4px 0;"><strong>Email</strong></td><td>${escapeHtml(email)}</td></tr>
      <tr><td style="padding: 4px 12px 4px 0;"><strong>Phone</strong></td><td>${escapeHtml(phone)}</td></tr>
      ${instagram ? `<tr><td style="padding: 4px 12px 4px 0;"><strong>Instagram</strong></td><td>${escapeHtml(instagram)}</td></tr>` : ""}
      <tr><td style="padding: 4px 12px 4px 0;"><strong>Coverup?</strong></td><td>${isCoverup ? "Yes — existing tattoo coverup" : "No"}</td></tr>
      ${referencePiece ? `<tr><td style="padding: 4px 12px 4px 0;"><strong>Portfolio Reference</strong></td><td>${escapeHtml(referencePiece)}</td></tr>` : ""}
      <tr><td style="padding: 4px 12px 4px 0;"><strong>Size</strong></td><td>${escapeHtml(size)}</td></tr>
      <tr><td style="padding: 4px 12px 4px 0;"><strong>Placement</strong></td><td>${escapeHtml(placement)}</td></tr>
      <tr><td style="padding: 4px 12px 4px 0;"><strong>Artist Preference</strong></td><td>${escapeHtml(artistPreference)}</td></tr>
      <tr><td style="padding: 4px 12px 4px 0;"><strong>First Tattoo?</strong></td><td>${escapeHtml(firstTattoo)}</td></tr>
      ${dates ? `<tr><td style="padding: 4px 12px 4px 0;"><strong>Preferred Timeframe</strong></td><td>${escapeHtml(dates.slice(0, 200))}</td></tr>` : ""}
      <tr><td style="padding: 4px 12px 4px 0;"><strong>Attached Photos</strong></td><td>${attachments.length}</td></tr>
    </table>
    <h3>Idea &amp; Notes</h3>
    <p style="white-space: pre-wrap;">${escapeHtml(idea)}</p>
    <hr>
    <p style="color: #666; font-size: 12px;">
      Sent from bleedinginktattoo.com/book. Deposit reminder: $${DEPOSIT_MIN} ${DEPOSIT_POLICY} to lock the slot.
    </p>
  `;

  const text = [
    `New Tattoo ${tag} Request`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    instagram ? `Instagram: ${instagram}` : null,
    `Coverup: ${isCoverup ? "Yes" : "No"}`,
    referencePiece ? `Portfolio Reference: ${referencePiece}` : null,
    `Size: ${size}`,
    `Placement: ${placement}`,
    `Artist Preference: ${artistPreference}`,
    `First Tattoo: ${firstTattoo}`,
    dates ? `Preferred Timeframe: ${dates.slice(0, 200)}` : null,
    `Attached Photos: ${attachments.length}`,
    "",
    "Idea & Notes:",
    idea,
    "",
    `Deposit reminder: $${DEPOSIT_MIN} ${DEPOSIT_POLICY}.`,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  const sent = await sendShopEmail({
    subject,
    replyTo: email,
    html,
    text,
    attachments: attachments.length > 0 ? attachments : undefined,
    meta: {
      route: "/book",
      size,
      placement,
      artistPreference,
      firstTattoo,
      isCoverup,
      ideaLength: idea.length,
    },
  });

  if (!sent.ok) {
    return { ok: false, error: sent.error };
  }

  return { ok: true };
}
