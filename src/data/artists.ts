/**
 * Artists roster — v1 (confirmed Austin 2026-08-17).
 *
 * Future: add more artists by appending to this array. Each artist's
 * /artists/[slug] page is auto-generated from this data.
 */

import type { Artist } from "@/types";
import { STUDIO_IMAGE } from "@/lib/constants";

export const ARTISTS: Artist[] = [
  {
    slug: "isiah-jackson",
    name: "Isiah Jackson",
    role: "Owner · Lead Artist",
    instagram: "ibleedink_600",
    yearsTattooing: undefined, // owner to confirm
    specialties: ["Custom", "Black & Grey", "Coverups", "Color", "Fine Line"],
    bio: "Owner and lead artist at Bleeding Ink. Custom pieces, black & grey realism, coverups, and color work are the focus. Approach is hands-on with every client — bring your idea, leave with ink you actually want to live with.",
    joinedYear: 2024,
    photo: STUDIO_IMAGE,
  },
  {
    slug: "courtney-fetzer",
    name: "Courtney Fetzer",
    role: "Apprentice Artist",
    instagram: undefined, // personal IG not publicly linked to shop
    yearsTattooing: undefined, // apprentice, started June 2026
    specialties: ["Apprentice", "Custom"],
    bio: "Joining the team in June 2026. Working her way through the craft and growing into her style. Dedicated, detail-focused, and a pleasure to sit with.",
    joinedYear: 2026,
  },
];

export function getArtist(slug: string): Artist | undefined {
  return ARTISTS.find((a) => a.slug === slug);
}
