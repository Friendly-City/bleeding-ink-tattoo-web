"use server";

/**
 * Server action for the consultation request form on /book.
 *
 * Validates all required fields (including size & placement), checks a hidden
 * honeypot against bots, and delivers via the shared Resend REST mailer
 * (gracefully falling back to PII-redacted demo logging when unconfigured).
 */

import { DEPOSIT_MIN, DEPOSIT_POLICY } from "@/lib/constants";
import { escapeHtml, sendShopEmail } from "@/lib/email";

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

export interface BookResult {
  ok: boolean;
  error?: string;
}

export async function submitConsultation(formData: FormData): Promise<BookResult> {
  // Honeypot anti-spam trap (bots fill hidden fields; return silent success)
  const trap = String(formData.get("website") ?? "").trim();
  if (trap.length > 0) {
    return { ok: true };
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

  const subject = `[Bleeding Ink Consultation] ${placement} (${size}) — ${name}`;
  const html = `
    <h2>New Tattoo Consultation Request</h2>
    <table style="border-collapse: collapse;">
      <tr><td style="padding: 4px 12px 4px 0;"><strong>Name</strong></td><td>${escapeHtml(name)}</td></tr>
      <tr><td style="padding: 4px 12px 4px 0;"><strong>Email</strong></td><td>${escapeHtml(email)}</td></tr>
      <tr><td style="padding: 4px 12px 4px 0;"><strong>Phone</strong></td><td>${escapeHtml(phone)}</td></tr>
      ${instagram ? `<tr><td style="padding: 4px 12px 4px 0;"><strong>Instagram</strong></td><td>${escapeHtml(instagram)}</td></tr>` : ""}
      <tr><td style="padding: 4px 12px 4px 0;"><strong>Size</strong></td><td>${escapeHtml(size)}</td></tr>
      <tr><td style="padding: 4px 12px 4px 0;"><strong>Placement</strong></td><td>${escapeHtml(placement)}</td></tr>
      <tr><td style="padding: 4px 12px 4px 0;"><strong>Artist Preference</strong></td><td>${escapeHtml(artistPreference)}</td></tr>
      <tr><td style="padding: 4px 12px 4px 0;"><strong>First Tattoo?</strong></td><td>${escapeHtml(firstTattoo)}</td></tr>
      ${dates ? `<tr><td style="padding: 4px 12px 4px 0;"><strong>Preferred Timeframe</strong></td><td>${escapeHtml(dates.slice(0, 200))}</td></tr>` : ""}
    </table>
    <h3>Idea &amp; Notes</h3>
    <p style="white-space: pre-wrap;">${escapeHtml(idea)}</p>
    <hr>
    <p style="color: #666; font-size: 12px;">
      Sent from bleedinginktattoo.com/book. Deposit reminder: $${DEPOSIT_MIN} ${DEPOSIT_POLICY} to lock the slot.
    </p>
  `;

  const text = [
    "New Tattoo Consultation Request",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    instagram ? `Instagram: ${instagram}` : null,
    `Size: ${size}`,
    `Placement: ${placement}`,
    `Artist Preference: ${artistPreference}`,
    `First Tattoo: ${firstTattoo}`,
    dates ? `Preferred Timeframe: ${dates.slice(0, 200)}` : null,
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
    meta: {
      route: "/book",
      size,
      placement,
      artistPreference,
      firstTattoo,
      ideaLength: idea.length,
    },
  });

  if (!sent.ok) {
    return { ok: false, error: sent.error };
  }

  return { ok: true };
}
