/**
 * Single source of truth for all brand tokens and shop policies.
 *
 * NEVER hardcode these values in JSX. Import from this file.
 * Mirrors to globals.css @theme block — keep them in sync.
 */

// Brand colors (Street / Hustle direction — confirmed Austin 2026-08-17)
// Verified WCAG AA contrast ratios:
//   BLEED_RED (#8B0000) on INK_BLACK (#0A0A0A)        = 1.98:1 (decorative / fill only — NEVER dark-bg text)
//   BLEED_RED (#8B0000) on BONE_WHITE (#F5F1E8)       = 8.88:1 (WCAG AAA pass — light-bg text/borders)
//   BLEED_RED_BRIGHT (#E63946) on INK_BLACK (#0A0A0A) = 4.75:1 (WCAG AA pass — dark-bg text/borders)
//   BLEED_RED_BRIGHT (#E63946) on BONE_WHITE (#F5F1E8)= 3.70:1 (fail for body text — do NOT use on light bg)
//   ASH_GRAY (#666666) on BONE_WHITE (#F5F1E8)        = 5.09:1 (WCAG AA pass)
//   GOLD (#C9A84C) on INK_BLACK (#0A0A0A)             = 8.66:1 (WCAG AAA pass)
export const BLEED_RED = "#8B0000";         // fill buttons + text/accents on BONE_WHITE only
export const BLEED_RED_BRIGHT = "#E63946";  // text/accents on INK_BLACK dark sections only
export const INK_BLACK = "#0A0A0A";         // dark sections + text on light
export const BONE_WHITE = "#F5F1E8";        // light sections + text on dark
export const ASH_GRAY = "#666666";          // secondary text on light (WCAG AA 5.09:1)
export const GOLD = "#C9A84C";              // high-contrast accent + focus rings on dark

// Business tokens (single source of truth — change here, propagates everywhere)
export const DEPOSIT_MIN = 65;              // USD, non-refundable, confirmed 2026-08-17
export const DEPOSIT_POLICY = "non-refundable";

// Unified shop policies (confirmed 2026-12-27 — single source of truth across FAQ, Pricing, About, Book, Legal)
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
