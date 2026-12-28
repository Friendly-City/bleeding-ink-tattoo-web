/**
 * Utility helpers. Keep small — domain helpers live in their own modules.
 */
import { SHOP } from "./constants";

/** Build a tel: link for the shop phone */
export function telLink(): string {
  return `tel:${SHOP.phone.tel}`;
}

/** Build a Google Maps embed URL for the shop address */
export function mapsEmbedUrl(): string {
  const addr = `${SHOP.address.street}, ${SHOP.address.city}, ${SHOP.address.state} ${SHOP.address.zip}`;
  return `https://maps.google.com/maps?q=${encodeURIComponent(addr)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

/** Build a Google Maps link (opens in new tab) for the shop address */
export function mapsLink(): string {
  const addr = `${SHOP.address.street}, ${SHOP.address.city}, ${SHOP.address.state} ${SHOP.address.zip}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}`;
}

/** Slugify a name (for artist detail pages) */
export function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Format a dollar amount as USD */
export function formatUSD(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

/**
 * Normalize typography dashes in data strings for Obsidian Atelier UI:
 * - em-dashes become commas (never mid-sentence em-dashes)
 * - spaced en-dashes (e.g. time spans) become spaced hyphens
 * - unspaced en-dashes (e.g. "2–4 hr / session") become plain hyphens
 */
export function cleanPunctuation(input: string): string {
  return input
    .replace(/\s*\u2014\s*/g, ", ")
    .replace(/\s+\u2013\s+/g, " - ")
    .replace(/\u2013/g, "-");
}
