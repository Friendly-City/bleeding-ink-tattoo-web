/**
 * Pure state, option definitions, URL query parsing, and step validation
 * helpers for the progressive 3-step consultation wizard on /book.
 *
 * All option `value` strings match the allowed sets in src/app/book/actions.ts.
 */

export interface BookingDraft {
  name: string;
  phone: string;
  email: string;
  instagram: string;
  idea: string;
  size: string;
  placement: string;
  dates: string;
  artist: string;
  firstTattoo: string;
  isCoverup: boolean;
}

export interface SizeOption {
  value: "small" | "medium" | "large" | "xl" | "unsure";
  label: string;
  guide: string;
  detail: string;
}

export interface PlacementOption {
  value:
    | "forearm"
    | "upper-arm"
    | "shoulder"
    | "back"
    | "chest"
    | "ribs"
    | "leg"
    | "wrist"
    | "neck"
    | "other";
  label: string;
}

export interface ArtistOption {
  value: "no-preference" | "isiah-jackson" | "courtney-fetzer";
  label: string;
  role: string;
  summary: string;
}

export interface FirstTattooOption {
  value: "no" | "yes" | "first-with-shop";
  label: string;
}

export const SIZE_OPTIONS: readonly SizeOption[] = [
  { value: "small", label: "Small", guide: 'Under 4"', detail: "Wrist, ankle, or compact piece" },
  { value: "medium", label: "Medium", guide: '4" - 7"', detail: "Forearm, calf, or shoulder" },
  { value: "large", label: "Large", guide: '8" - 12"', detail: "Half sleeve, thigh, or chest" },
  { value: "xl", label: "XL / Sleeve", guide: '12"+', detail: "Full sleeve or back piece" },
  { value: "unsure", label: "Not sure yet", guide: "We'll size it", detail: "Decide together at consult" },
] as const;

export const PLACEMENT_OPTIONS: readonly PlacementOption[] = [
  { value: "forearm", label: "Forearm" },
  { value: "upper-arm", label: "Upper Arm" },
  { value: "shoulder", label: "Shoulder" },
  { value: "back", label: "Back" },
  { value: "chest", label: "Chest" },
  { value: "ribs", label: "Ribs" },
  { value: "leg", label: "Leg / Calf / Thigh" },
  { value: "wrist", label: "Wrist / Hand" },
  { value: "neck", label: "Neck" },
  { value: "other", label: "Other" },
] as const;

export const ARTIST_OPTIONS: readonly ArtistOption[] = [
  {
    value: "no-preference",
    label: "No preference",
    role: "Match me to best fit",
    summary: "We will pair your piece with the right artist and earliest availability.",
  },
  {
    value: "isiah-jackson",
    label: "Isiah Jackson",
    role: "Owner, Lead Artist",
    summary: "Custom black & grey realism, heavy coverups, color work, and fine line.",
  },
  {
    value: "courtney-fetzer",
    label: "Courtney Fetzer",
    role: "Apprentice Artist",
    summary: "Detail-focused custom sessions while building her studio portfolio.",
  },
] as const;

export const FIRST_TATTOO_OPTIONS: readonly FirstTattooOption[] = [
  { value: "no", label: "No, I have others" },
  { value: "yes", label: "Yes, my first" },
  { value: "first-with-shop", label: "First at Bleeding Ink" },
] as const;

const VALID_SIZES = new Set<string>(SIZE_OPTIONS.map((o) => o.value));
const VALID_PLACEMENTS = new Set<string>(PLACEMENT_OPTIONS.map((o) => o.value));
const VALID_ARTISTS = new Set<string>(ARTIST_OPTIONS.map((o) => o.value));

export function createEmptyDraft(): BookingDraft {
  return {
    name: "",
    phone: "",
    email: "",
    instagram: "",
    idea: "",
    size: "",
    placement: "",
    dates: "",
    artist: "no-preference",
    firstTattoo: "no",
    isCoverup: false,
  };
}

export function validateStep1(
  draft: Pick<BookingDraft, "size" | "placement" | "idea">
): string | null {
  if (!VALID_SIZES.has(draft.size)) {
    return "Please select an approximate tattoo size.";
  }
  if (!VALID_PLACEMENTS.has(draft.placement)) {
    return "Please select a tattoo placement.";
  }
  const idea = draft.idea.trim();
  if (idea.length < 20) {
    return "Tell us a bit more about your idea (at least 20 characters) so we can prepare.";
  }
  if (idea.length > 4000) {
    return "Please keep your tattoo description under 4,000 characters.";
  }
  return null;
}

export function validateStep3(
  draft: Pick<BookingDraft, "name" | "phone" | "email">
): string | null {
  const name = draft.name.trim();
  if (name.length < 2 || name.length > 120) {
    return "Please enter your name (2 to 120 characters).";
  }

  const phone = draft.phone.trim();
  if (phone.replace(/\D/g, "").length < 10 || phone.length > 30) {
    return "Please provide a 10-digit phone number so we can call or text you back.";
  }

  const email = draft.email.trim();
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "Please enter a valid email address.";
  }

  return null;
}

export interface ParsedBookParams {
  artist: string;
  style: string;
  service: string;
  ref: string;
  isCoverup: boolean;
  seedIdea: string;
  refLabel: string;
}

export function parseBookSearchParams(search: string): ParsedBookParams {
  const params = new URLSearchParams(search);
  const rawArtist = (params.get("artist") ?? "").trim();
  const style = (params.get("style") ?? "").trim();
  const service = (params.get("service") ?? "").trim();
  const ref = (params.get("ref") ?? "").trim();

  const artist = VALID_ARTISTS.has(rawArtist) ? rawArtist : "";
  const isCoverup =
    service.toLowerCase() === "coverups" || style.toLowerCase() === "coverup";
  const refLabel = [ref, style].filter(Boolean).join(" / ");
  const seedIdea = ref
    ? `Interested in a ${style ? `${style} ` : ""}piece inspired by "${ref}". `
    : service.toLowerCase() === "coverups"
      ? "Looking for a coverup consultation for an existing tattoo. "
      : "";

  return {
    artist,
    style,
    service,
    ref,
    isCoverup,
    seedIdea,
    refLabel,
  };
}
