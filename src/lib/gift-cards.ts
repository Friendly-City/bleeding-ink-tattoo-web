/**
 * Validation helpers for optional external gift card checkout URLs.
 *
 * When NEXT_PUBLIC_GIFT_CARD_URL is unset, invalid, untrusted, or still set to
 * a template placeholder, /gift-cards cleanly shows in-studio physical gift
 * certificates with zero dead checkout buttons.
 */

const ALLOWED_GIFT_CARD_HOSTS = [
  "squareup.com",
  "square.site",
  "glossgenius.com",
  "buy.stripe.com",
  "checkout.stripe.com",
] as const;

const PLACEHOLDER_PATTERN = /(your-studio|your-shop|example|placeholder)/i;

export function isValidGiftCardUrl(raw: string | undefined): raw is string {
  if (!raw) return false;
  const trimmed = raw.trim();
  if (!trimmed || trimmed !== raw) return false;

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return false;
    if (parsed.username || parsed.password) return false;

    const host = parsed.hostname.toLowerCase();
    const isAllowedHost = ALLOWED_GIFT_CARD_HOSTS.some(
      (allowed) => host === allowed || host.endsWith(`.${allowed}`)
    );
    if (!isAllowedHost) return false;

    let decoded = raw;
    try {
      decoded = decodeURIComponent(raw);
    } catch {
      return false;
    }

    if (PLACEHOLDER_PATTERN.test(raw) || PLACEHOLDER_PATTERN.test(decoded)) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}
