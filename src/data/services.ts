/**
 * Services offered at Bleeding Ink.
 *
 * Pricing follows our confirmed posture: honest starting points shown here,
 * no published hourly rates, and final quotes given in person at the free
 * consultation. Deposit ($65 non-refundable) comes from DEPOSIT_MIN.
 */

import type { Service } from "@/types";
import { DEPOSIT_MIN, DEPOSIT_POLICY, STUDIO_IMAGE } from "@/lib/constants";

export const SERVICES: Service[] = [
  {
    slug: "custom-tattoos",
    name: "Custom Tattoos",
    shortDescription:
      "Original designs built around your idea. Bring reference photos, a description, or a vague feeling, and we'll work it out together in the consultation.",
    longDescription:
      "Every custom tattoo starts with a free consultation. We'll talk through placement, size, style, and budget, then sketch and refine before any ink goes down. Most custom work needs 2-4 hours per session.",
    startingPrice: "From $150",
    duration: "2-4 hr / session",
    image: "/images/portfolio/isiah/cherub-skeleton-hand.jpg",
    imageAlt: "Custom black-and-grey hand tattoo by Isiah Jackson at Bleeding Ink",
  },
  {
    slug: "coverups",
    name: "Coverups",
    shortDescription:
      "Specialty of the shop. If you've got an old tattoo you're done with, we'll work with you to design something that covers it without losing the style you actually want.",
    longDescription:
      "Coverups require a careful eye, because color, density, and placement all matter. Some coverups can be done in one session; others benefit from laser lightening first. Consultation is free; we'll tell you upfront what's realistic.",
    startingPrice: "From $250",
    duration: "Usually 1 session",
    image: "/images/portfolio/isiah/skull-hand-piece.jpg",
    imageAlt: "Heavy blackwork skull hand coverup tattoo by Isiah Jackson",
  },
  {
    slug: "color-work",
    name: "Color Work",
    shortDescription:
      "Saturated, long-lasting color. We work in a range of palettes, from bold full-color pieces and crimson florals to traditional Americana, whatever fits the design.",
    startingPrice: "From $180",
    duration: "Varies by piece",
    image: "/images/portfolio/isiah/roses-forearm.jpg",
    imageAlt: "Vibrant crimson roses forearm color tattoo by Isiah Jackson",
  },
  {
    slug: "consultations",
    name: "Free Consultations",
    shortDescription:
      "Every custom piece starts with a conversation. Walk in or book ahead; bring your idea, and we'll bring honest advice.",
    longDescription: `Walk-ins welcome for consultations and small pieces. We'll look at placement, size, style, and budget, and give you a realistic timeline and quote. Deposits are $${DEPOSIT_MIN} (${DEPOSIT_POLICY}) when you're ready to lock in a session.`,
    startingPrice: "Always free",
    duration: "15-30 min",
    image: STUDIO_IMAGE,
    imageAlt: "Isiah Jackson inside the Bleeding Ink studio at Johnstown Galleria",
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
