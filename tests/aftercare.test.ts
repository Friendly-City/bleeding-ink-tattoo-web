import { describe, expect, it } from "vitest";
import { getHealingStage } from "@/lib/aftercare";
import { POLICIES } from "@/lib/constants";

describe("getHealingStage", () => {
  it("returns day-0 stage for same-day tattoo", () => {
    const stage = getHealingStage("2026-12-27", "2026-12-27");
    expect(stage).not.toBeNull();
    expect(stage?.stageId).toBe("day-0");
    expect(stage?.daysSince).toBe(0);
    expect(stage?.anchorId).toBe("first-24");
    expect(stage?.todayFocus.length).toBeGreaterThan(0);
    expect(stage?.cautions.length).toBeGreaterThan(0);
  });

  it("returns days-1-3 stage for day 2", () => {
    const stage = getHealingStage("2026-12-25", "2026-12-27");
    expect(stage).not.toBeNull();
    expect(stage?.stageId).toBe("days-1-3");
    expect(stage?.daysSince).toBe(2);
    expect(stage?.anchorId).toBe("week-one");
  });

  it("returns days-4-14 stage for day 7 with no-picking and no-swimming cautions", () => {
    const stage = getHealingStage("2026-12-20", "2026-12-27");
    expect(stage).not.toBeNull();
    expect(stage?.stageId).toBe("days-4-14");
    expect(stage?.daysSince).toBe(7);
    expect(stage?.anchorId).toBe("weeks-two-three");

    const cautionsText = stage!.cautions.join(" ").toLowerCase();
    expect(cautionsText).toMatch(/no picking|don't pick|do not pick/);
    expect(cautionsText).toMatch(/no swimming|swim/);
  });

  it("returns days-15-30 stage for day 21", () => {
    const stage = getHealingStage("2026-12-06", "2026-12-27");
    expect(stage).not.toBeNull();
    expect(stage?.stageId).toBe("days-15-30");
    expect(stage?.daysSince).toBe(21);
    expect(stage?.anchorId).toBe("timeline");
  });

  it("returns settled stage for day 45 referencing POLICIES.touchUpWindow", () => {
    const stage = getHealingStage("2026-11-12", "2026-12-27");
    expect(stage).not.toBeNull();
    expect(stage?.stageId).toBe("settled");
    expect(stage?.daysSince).toBe(45);
    expect(stage?.anchorId).toBe("timeline");

    const combinedText = [...stage!.todayFocus, ...stage!.cautions].join(" ");
    expect(combinedText).toContain(POLICIES.touchUpWindow);
  });

  it("keeps settled stage copy natural past 60 days without urging a 60-day call window", () => {
    const stage = getHealingStage("2026-06-30", "2026-12-27");
    expect(stage).not.toBeNull();
    expect(stage?.stageId).toBe("settled");
    expect(stage?.daysSince).toBe(180);
    expect(stage?.anchorId).toBe("timeline");

    const combinedText = [...stage!.todayFocus, ...stage!.cautions].join(" ");
    expect(combinedText).toContain(POLICIES.touchUpWindow);
    expect(combinedText).toMatch(/refresh/i);
    expect(combinedText).not.toMatch(/call.*within 60 days/i);
  });

  it("returns upcoming stage with daysSince 0 and prep checklist for future date", () => {
    const stage = getHealingStage("2099-01-01", "2026-12-27");
    expect(stage).not.toBeNull();
    expect(stage?.stageId).toBe("upcoming");
    expect(stage?.daysSince).toBe(0);
    expect(stage?.anchorId).toBe("first-24");
    expect(stage?.todayFocus.length).toBeGreaterThan(0);
  });

  it("returns null for invalid or non-existent calendar dates", () => {
    expect(getHealingStage("not-a-date", "2026-12-27")).toBeNull();
    expect(getHealingStage("2026-02-30", "2026-12-27")).toBeNull();
    expect(getHealingStage("", "2026-12-27")).toBeNull();
    expect(getHealingStage("2026-12-27", "invalid-today")).toBeNull();
  });

  it("computes exact day count across DST transitions using UTC midnight", () => {
    // 2026-11-01 is US fall-back day (25-hour local day); UTC midnight diff must still be 1 day
    const stage = getHealingStage("2026-11-01", "2026-11-02");
    expect(stage?.daysSince).toBe(1);
    expect(stage?.stageId).toBe("days-1-3");
  });
});
