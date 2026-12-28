/**
 * Coverup readiness evaluation logic for /coverups and CoverupReadinessChecker.
 *
 * Pure, deterministic helper with zero DOM dependencies so it stays unit-testable
 * and SSR-safe. Always preserves `service=coverups` as the first query parameter
 * so /book automatically checks "Is this a coverup?" and opens photo upload.
 */

export type InkDensity = "light" | "medium" | "heavy-black";
export type CoverupStyleGoal = "black-grey" | "color" | "unsure";
export type CoverupVerdict =
  | "strong-candidate"
  | "consult-recommended"
  | "laser-may-help";

export interface CoverupAnswers {
  inkDensity: InkDensity;
  openToLarger: boolean;
  styleGoal: CoverupStyleGoal;
  hadLaser: boolean;
}

export interface CoverupAssessment {
  verdict: CoverupVerdict;
  headline: string;
  summary: string;
  checklist: string[];
  bookHref: string;
}

function buildCoverupBookHref(styleGoal: CoverupStyleGoal): string {
  const params = new URLSearchParams();
  params.set("service", "coverups");

  if (styleGoal === "black-grey") {
    params.set("style", "Black & Grey");
  } else if (styleGoal === "color") {
    params.set("style", "Color");
  }

  return `/book?${params.toString()}`;
}

function styleGuidance(styleGoal: CoverupStyleGoal, inkDensity: InkDensity): string {
  if (styleGoal === "color") {
    return inkDensity === "light"
      ? "Deep, saturated color palettes work well over light ink; bring 2-3 color references."
      : "Choose rich, cool, or high-contrast saturated tones (crimson, deep teal, indigo) rather than light pastels.";
  }

  if (styleGoal === "black-grey") {
    return "Black & grey realism and heavy shadow packing excel at hiding old lines in natural texture.";
  }

  return "Save 2-3 rough style references (dark botanicals, skulls, horror, geometric, or heavy color) so we can map flow together.";
}

export function evaluateCoverupReadiness(
  answers: CoverupAnswers
): CoverupAssessment {
  const { inkDensity, openToLarger, styleGoal, hadLaser } = answers;
  const bookHref = buildCoverupBookHref(styleGoal);
  const styleNote = styleGuidance(styleGoal, inkDensity);

  if (inkDensity === "heavy-black" && !hadLaser && !openToLarger) {
    return {
      verdict: "laser-may-help",
      headline: "Laser lightening may help first",
      summary:
        "Dense, solid black ink kept close to the original size rarely disappears cleanly in one pass. Even 1-3 laser-lightening sessions open up far better design options, and we'll give you an honest read free in person before you commit.",
      checklist: [
        "Consider 1-3 laser lightening sessions to break up solid black ink before covering.",
        "Take a clear, straight-on daylight photo of the existing piece (no flash or filters).",
        "Avoid locking in a dense rework without an honest in-person skin and scar-tissue check.",
        styleNote,
      ],
      bookHref,
    };
  }

  if ((inkDensity === "light" || inkDensity === "medium") && openToLarger) {
    return {
      verdict: "strong-candidate",
      headline: "Strong coverup candidate",
      summary:
        inkDensity === "light"
          ? "Faded or light ink paired with room to scale up gives you the widest design freedom. Most pieces in this range cover cleanly in a single well-planned session."
          : "Medium ink paired with flexibility to go 2-3× larger gives us room to build strong contrast and guide the eye away from the old lines.",
      checklist: [
        "Plan for 2-3× the footprint of your old tattoo so fresh focal points draw the eye.",
        "Snap a straight-on photo in natural daylight and upload it on the booking form.",
        hadLaser
          ? "Note how long ago your last laser session was (skin needs full healing before new ink)."
          : "Expect bold dark anchors placed intentionally over the heaviest spots of the old work.",
        styleNote,
      ],
      bookHref,
    };
  }

  const summary =
    inkDensity === "heavy-black" && openToLarger
      ? "Heavy black ink can still be covered when you're open to scaling up, though design options stay bold and dark. We'll inspect it in person to tell you whether direct coverup or a couple of laser sessions makes more sense."
      : inkDensity === "heavy-black" && hadLaser
        ? "Starting laser lightening helps a lot. We'll check how much the black has broken up in person and confirm whether it's ready for ink now or needs one more lightening pass."
        : "Keeping a coverup close to the original size limits where new shadows and focal points can sit. Stop in for a quick look so we can tell you honestly what will age cleanly without looking muddy.";

  const checklist: string[] = [
    "Take a well-lit, straight-on daylight photo showing the full piece and surrounding skin.",
    openToLarger
      ? "Bring flexible placement ideas, as expanding 2-3× widens what hides heavy black cleanly."
      : "Be open to small extensions beyond the old edges if they help disguise stubborn lines.",
    hadLaser
      ? "Share the date of your most recent laser session so we confirm skin is fully healed."
      : inkDensity === "heavy-black"
        ? "Ask during the free consult whether 1-3 laser lightening sessions would unlock lighter styles."
        : "We'll check ink saturation and raised linework up close so the new piece stays legible.",
    styleNote,
  ];

  return {
    verdict: "consult-recommended",
    headline: "In-person consult recommended",
    summary,
    checklist,
    bookHref,
  };
}
