/**
 * Single source of truth for all Obsidian Atelier design tokens and shop policies.
 *
 * NEVER hardcode these values in JSX. Import from this file or use Tailwind v4
 * semantic classes defined in src/app/globals.css.
 */

// Canonical Obsidian Atelier palette (sync with src/app/globals.css @theme)
export const CANVAS = "#0B0B0E";          // Primary page background
export const SURFACE = "#131317";         // Elevated cards, form panels, modals
export const SURFACE_RAISED = "#1B1B22";  // Interactive hover states, inputs, chips
export const INK_PRIMARY = "#F4F4F6";     // Headings, primary copy, active labels (17.9:1 on canvas)
export const INK_SECONDARY = "#A1A1AA";   // Body paragraphs, descriptions, helper text (7.6:1 on canvas)
export const INK_MUTED = "#90909C";       // Captions, inactive metadata (5.6:1 on canvas)
export const ACCENT = "#DC2626";          // Primary solid button fills (4.83:1 with #FFFFFF)
export const ACCENT_HOVER = "#B91C1C";    // Primary CTA hover & deep fill (6.47:1 with #FFFFFF)
export const ACCENT_TEXT = "#F87171";     // Accent text, active links, errors on obsidian (7.3:1 on canvas)
export const STATUS_OPEN = "#34D399";     // Live "Open now" semantic indicator dot/text (10.9:1 on canvas)

// Temporary legacy aliases so untouched pages in Tasks 2-5 compile cleanly until Task 6 purges them
/** @deprecated Use ACCENT / ACCENT_HOVER instead. */
export const BLEED_RED = ACCENT_HOVER;
/** @deprecated Use ACCENT_TEXT instead. */
export const BLEED_RED_BRIGHT = ACCENT_TEXT;
/** @deprecated Use CANVAS instead. */
export const INK_BLACK = CANVAS;
/** @deprecated Use INK_PRIMARY instead. */
export const BONE_WHITE = INK_PRIMARY;
/** @deprecated Use INK_MUTED instead. */
export const ASH_GRAY = "#666666";
/** @deprecated Use ACCENT_TEXT / STATUS_OPEN instead. */
export const GOLD = "#C9A84C";

// Business tokens (single source of truth - change here, propagates everywhere)
export const DEPOSIT_MIN = 65;              // USD, non-refundable, confirmed 2026-08-17
export const DEPOSIT_POLICY = "non-refundable";

// Unified shop policies (confirmed 2026-12-27 - single source of truth across FAQ, Pricing, About, Book, Legal)
export const POLICIES = {
  minAge: "18+ with valid photo ID (no exceptions)",
  minAgeShort: "18+ only",
  touchUpWindow: "60 days",
  rescheduleNoticeHours: 48,
  responseSla: "1–2 business days",
  pricingPosture: "Starting prices shown for common pieces; final quotes are always given in person at your free consultation — no published hourly rates.",
  paymentMethods: "Cash, card, and Venmo",
  // Set once Google Business Profile is claimed (e.g. https://search.google.com/local/writereview?placeid=...)
  googleReviewUrl: "",
} as const;

// Shop identity (confirmed 2026-08-17)
export const SHOP = {
  name: "Bleeding Ink",
  legal: "Bleeding Ink Tattooing",
  owner: "Isiah Jackson",
  tagline: "Appointments preferred, walk-ins always welcome.",
  taglineExtended: "Free consultation. Coverups our specialty. Color work our craft.",
  memorialTagline: "LONGLIVEMYBRUDDAS 🪦🕊️",
  address: {
    street: "500 Galleria Dr",
    suite: "", // owner to fill in
    city: "Johnstown",
    state: "PA",
    zip: "15904",
    mall: "Johnstown Galleria",
    geo: {
      latitude: 40.2687,
      longitude: -78.8439,
    },
  },
  phone: {
    display: "(215) 980-1386",
    tel: "+12159801386",
  },
  email: {
    // No public email yet. Forms route to RESEND_TO_EMAIL env var.
    primary: "",
  },
  hours: [
    { day: "Sunday",    hours: "Closed" },
    { day: "Monday",    hours: "Closed" },
    { day: "Tuesday",   hours: "11:00 AM – 7:00 PM" },
    { day: "Wednesday", hours: "11:00 AM – 7:00 PM" },
    { day: "Thursday",  hours: "11:00 AM – 7:00 PM" },
    { day: "Friday",    hours: "11:00 AM – 7:00 PM" },
    { day: "Saturday",  hours: "11:00 AM – 7:00 PM" },
  ],
  social: {
    facebook: "https://www.facebook.com/BleedingInkTattooing/",
    instagram: "https://www.instagram.com/ibleedink_600/",
    instagramHandle: "@ibleedink_600",
    threads: "https://www.threads.net/@ibleedink_600",
  },
} as const;

// SEO defaults
export const SITE_URL = "https://bleedinginktattoo.com";
export const SITE_DESCRIPTION = `Custom tattoo studio in Johnstown, PA. Coverups, color work, walk-ins welcome. Located in the Johnstown Galleria. Free consultation, $${DEPOSIT_MIN} ${DEPOSIT_POLICY} deposit.`;
export const OG_IMAGE = "/og/default.png"; // 1200x630 raster PNG for Facebook/X/iMessage compatibility
export const STUDIO_IMAGE = "/images/portfolio/isiah/studio-isiah.jpg";
