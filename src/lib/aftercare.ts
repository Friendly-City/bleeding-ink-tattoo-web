/**
 * Pure, timezone-safe tattoo healing stage calculator for /aftercare.
 *
 * Parses YYYY-MM-DD strictly as UTC midnight timestamps so client timezones
 * and DST transitions never produce off-by-one day drift.
 */

import { POLICIES, SHOP } from "@/lib/constants";

export type HealingStageId =
  | "upcoming"
  | "day-0"
  | "days-1-3"
  | "days-4-14"
  | "days-15-30"
  | "settled";

export interface HealingStage {
  stageId: HealingStageId;
  daysSince: number;
  label: string;
  anchorId: string;
  headline: string;
  todayFocus: string[];
  cautions: string[];
}

const MS_PER_DAY = 86_400_000;
const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

function parseUtcIsoDate(iso: string): number | null {
  const match = ISO_DATE_RE.exec(iso);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  const utcMs = Date.UTC(year, month - 1, day);
  const check = new Date(utcMs);

  // Reject overflowed calendar dates such as "2026-02-30"
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }

  return utcMs;
}

function formatUtcIsoDate(utcMs: number): string {
  const d = new Date(utcMs);
  const year = d.getUTCFullYear().toString().padStart(4, "0");
  const month = (d.getUTCMonth() + 1).toString().padStart(2, "0");
  const day = d.getUTCDate().toString().padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Returns today's YYYY-MM-DD in America/New_York (Johnstown, PA) regardless of
 * the browser, Node, or Cloudflare Worker host timezone.
 */
export function getTodayNewYorkIso(now: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  const parts = formatter.formatToParts(now);
  const year = parts.find((p) => p.type === "year")?.value ?? "";
  const month = parts.find((p) => p.type === "month")?.value ?? "";
  const day = parts.find((p) => p.type === "day")?.value ?? "";
  return `${year}-${month}-${day}`;
}

/**
 * Shifts a valid YYYY-MM-DD date by deltaDays using UTC arithmetic.
 * Returns null if baseIso is invalid.
 */
export function shiftIsoDays(baseIso: string, deltaDays: number): string | null {
  const baseMs = parseUtcIsoDate(baseIso);
  if (baseMs === null) return null;
  return formatUtcIsoDate(baseMs + deltaDays * MS_PER_DAY);
}

export function getHealingStage(
  tattooDateIso: string,
  todayIso?: string
): HealingStage | null {
  const tattooMs = parseUtcIsoDate(tattooDateIso);
  if (tattooMs === null) return null;

  const resolvedTodayIso = todayIso ?? getTodayNewYorkIso();
  const todayMs = parseUtcIsoDate(resolvedTodayIso);
  if (todayMs === null) return null;

  const diffDays = Math.round((todayMs - tattooMs) / MS_PER_DAY);

  if (diffDays < 0) {
    return {
      stageId: "upcoming",
      daysSince: 0,
      label: "Upcoming Session",
      anchorId: "first-24",
      headline: "Prep before your ink day",
      todayFocus: [
        `Bring a valid photo ID (${POLICIES.minAgeShort}), eat a solid meal beforehand, and hydrate well.`,
        "Pick up fragrance-free soap, unscented lotion, and clean paper towels ahead of time.",
        "Set out loose, clean, breathable clothing that covers the placement area without rubbing.",
      ],
      cautions: [
        "Avoid sunburn, alcohol, or heavy fragranced lotions on the area before your session.",
        "Skip booking pools, hot tubs, lakes, or beach days for 2–3 weeks after your appointment.",
      ],
    };
  }

  if (diffDays === 0) {
    return {
      stageId: "day-0",
      daysSince: 0,
      label: "Day 0 · First 24 Hours",
      anchorId: "first-24",
      headline: "Protect the wrap and keep it clean",
      todayFocus: [
        "Leave your bandage on for the exact window your artist gave you (usually 2–6 hours).",
        "After removing it, gently wash with lukewarm water and unscented soap using clean hands.",
        "Pat dry with a clean paper towel and air-dry for 10–15 minutes before applying anything.",
        "Wear loose, clean, breathable clothing over the fresh piece.",
      ],
      cautions: [
        "Light clear plasma or faint ink weeping is normal today; thick yellow/green drainage is not.",
        "Do not use washcloths, reused bath towels, or re-bandage unless your artist gave second-skin directions.",
      ],
    };
  }

  if (diffDays <= 3) {
    return {
      stageId: "days-1-3",
      daysSince: diffDays,
      label: `Day ${diffDays} · Washing Routine`,
      anchorId: "week-one",
      headline: "Wash twice daily, keep moisture thin",
      todayFocus: [
        "Wash morning and night with lukewarm water and fragrance-free soap using clean hands only.",
        "Pat completely dry with a clean paper towel before applying anything.",
        "Apply a very thin layer of unscented ointment or lotion — skin should still breathe through it.",
      ],
      cautions: [
        "Skip heavy coats of ointment that suffocate healing skin or trap bacteria.",
        `If redness spreads, throbbing worsens, or you see thick drainage or fever after day 3, call ${SHOP.phone.display} or see a doctor.`,
      ],
    };
  }

  if (diffDays <= 14) {
    return {
      stageId: "days-4-14",
      daysSince: diffDays,
      label: `Day ${diffDays} · Peeling & Itching`,
      anchorId: "weeks-two-three",
      headline: "Hands off the flakes — let it peel naturally",
      todayFocus: [
        "Continue gentle twice-daily washing with lukewarm water and unscented soap.",
        "Apply a thin layer of unscented lotion when skin feels tight or dry.",
        "Tap lightly over clean clothing if itching flares up, and cover the piece from direct sun.",
      ],
      cautions: [
        "No picking, scratching, or peeling flakes or scabs — you can pull ink out and cause patchy scarring.",
        "No swimming, pools, hot tubs, baths, or lakes until peeling is completely finished (at least 2–3 weeks).",
      ],
    };
  }

  if (diffDays <= 30) {
    return {
      stageId: "days-15-30",
      daysSince: diffDays,
      label: `Day ${diffDays} · Surface Settling`,
      anchorId: "timeline",
      headline: "Outer skin is closing — keep protecting the ink",
      todayFocus: [
        "Moisturize daily with unscented lotion while lingering surface dryness fades.",
        "Keep the area covered outdoors, or apply SPF 30+ broad-spectrum sunscreen once fully closed.",
        "Confirm all peeling has completely stopped before submerging in pools, baths, or lakes.",
      ],
      cautions: [
        "Avoid tanning beds and direct UV exposure — sun is the #1 cause of premature fading.",
        "Even when the tattoo looks mostly smooth, deeper skin layers are still settling underneath.",
      ],
    };
  }

  if (diffDays <= 60) {
    return {
      stageId: "settled",
      daysSince: diffDays,
      label: `Day ${diffDays} · Settled & Touch-Up Check`,
      anchorId: "timeline",
      headline: "Surface looks healed — protect and assess clarity",
      todayFocus: [
        "Apply SPF 30+ broad-spectrum sunscreen whenever your tattoo sees sunlight.",
        "Moisturize regularly to keep lines, shading, and color saturation crisp.",
        `Check healed clarity for any touch-up within ${POLICIES.touchUpWindow} of your appointment (typically assessed after weeks 4–6).`,
      ],
      cautions: [
        "Deeper skin layers finish remodeling over months 2–6, so ink settles gradually into its final tone.",
        `Spot a light or patchy area? Call ${SHOP.phone.display} within ${POLICIES.touchUpWindow} of your appointment so we can schedule a look.`,
      ],
    };
  }

  return {
    stageId: "settled",
    daysSince: diffDays,
    label: `Day ${diffDays} · Fully Settled Ink`,
    anchorId: "timeline",
    headline: "Healed and settled — keep protecting the ink",
    todayFocus: [
      "Apply SPF 30+ broad-spectrum sunscreen whenever your tattoo sees sunlight.",
      "Moisturize regularly to keep lines, shading, and color saturation crisp.",
      `Complimentary touch-ups apply within ${POLICIES.touchUpWindow} of healing; paid refresh appointments are always available if older ink needs a boost.`,
    ],
    cautions: [
      "Deeper skin layers remodel over months 2–6; consistent sun protection is what keeps healed ink crisp long-term.",
      `Want to freshen up older ink or add onto this piece? Call ${SHOP.phone.display} anytime to book a refresh consult.`,
    ],
  };
}
