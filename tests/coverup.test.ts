import { describe, expect, it } from "vitest";
import {
  evaluateCoverupReadiness,
  type CoverupAnswers,
  type CoverupStyleGoal,
} from "@/lib/coverup";
import sitemap from "@/app/sitemap";
import { SITE_URL } from "@/lib/constants";

describe("evaluateCoverupReadiness", () => {
  it("rates light ink with openToLarger as strong-candidate and starts bookHref with /book?service=coverups", () => {
    const result = evaluateCoverupReadiness({
      inkDensity: "light",
      openToLarger: true,
      styleGoal: "black-grey",
      hadLaser: false,
    });

    expect(result.verdict).toBe("strong-candidate");
    expect(result.bookHref.startsWith("/book?service=coverups")).toBe(true);
    expect(result.bookHref).toBe("/book?service=coverups&style=Black+%26+Grey");
    expect(result.headline.length).toBeGreaterThan(0);
    expect(result.summary.length).toBeGreaterThan(0);
    expect(result.checklist.length).toBeGreaterThanOrEqual(3);
  });

  it("rates medium ink with openToLarger as strong-candidate and encodes Color style goal", () => {
    const result = evaluateCoverupReadiness({
      inkDensity: "medium",
      openToLarger: true,
      styleGoal: "color",
      hadLaser: false,
    });

    expect(result.verdict).toBe("strong-candidate");
    expect(result.bookHref).toBe("/book?service=coverups&style=Color");
    expect(result.checklist.some((item) => /dark|saturat|contrast|cool/i.test(item))).toBe(true);
  });

  it("rates heavy-black ink with no laser and not openToLarger as laser-may-help with honest laser guidance", () => {
    const result = evaluateCoverupReadiness({
      inkDensity: "heavy-black",
      openToLarger: false,
      styleGoal: "unsure",
      hadLaser: false,
    });

    expect(result.verdict).toBe("laser-may-help");
    expect(result.bookHref).toBe("/book?service=coverups");
    expect(
      result.checklist.some((item) => /laser/i.test(item) && /light/i.test(item))
    ).toBe(true);
  });

  it("rates constrained or heavy-black-with-options cases as consult-recommended", () => {
    const cases: CoverupAnswers[] = [
      { inkDensity: "heavy-black", openToLarger: true, styleGoal: "black-grey", hadLaser: false },
      { inkDensity: "heavy-black", openToLarger: false, styleGoal: "black-grey", hadLaser: true },
      { inkDensity: "medium", openToLarger: false, styleGoal: "color", hadLaser: false },
      { inkDensity: "light", openToLarger: false, styleGoal: "unsure", hadLaser: false },
    ];

    for (const answers of cases) {
      const result = evaluateCoverupReadiness(answers);
      expect(result.verdict).toBe("consult-recommended");
      expect(result.bookHref.startsWith("/book?service=coverups")).toBe(true);
      expect(result.checklist.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("always preserves service=coverups as the first query parameter across all style goals and combinations", () => {
    const densities: CoverupAnswers["inkDensity"][] = ["light", "medium", "heavy-black"];
    const styleGoals: CoverupStyleGoal[] = ["black-grey", "color", "unsure"];
    const bools = [false, true];

    for (const inkDensity of densities) {
      for (const openToLarger of bools) {
        for (const styleGoal of styleGoals) {
          for (const hadLaser of bools) {
            const result = evaluateCoverupReadiness({
              inkDensity,
              openToLarger,
              styleGoal,
              hadLaser,
            });
            expect(result.bookHref.startsWith("/book?service=coverups")).toBe(true);
            const params = new URLSearchParams(result.bookHref.split("?")[1] ?? "");
            expect(params.get("service")).toBe("coverups");
            if (styleGoal === "black-grey") {
              expect(params.get("style")).toBe("Black & Grey");
            } else if (styleGoal === "color") {
              expect(params.get("style")).toBe("Color");
            } else {
              expect(params.has("style")).toBe(false);
            }
          }
        }
      }
    }
  });
});

describe("coverups sitemap registration", () => {
  it("lists /coverups with priority 0.85 and raster PNG OG image", () => {
    const entries = sitemap();
    const entry = entries.find((e) => e.url === `${SITE_URL}/coverups`);
    expect(entry).toBeDefined();
    expect(entry?.priority).toBe(0.85);
    expect(entry?.images?.[0]?.endsWith(".png")).toBe(true);
  });
});
