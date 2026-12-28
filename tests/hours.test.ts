import { describe, expect, it } from "vitest";
import { getShopOpenStatus, parseHoursRange } from "@/lib/hours";

describe("parseHoursRange", () => {
  it("parses standard Tue-Sat hours", () => {
    expect(parseHoursRange("11:00 AM - 7:00 PM")).toEqual({
      open: 11 * 60,
      close: 19 * 60,
    });
    expect(parseHoursRange("11:00 AM – 7:00 PM")).toEqual({
      open: 11 * 60,
      close: 19 * 60,
    });
  });

  it("returns null for Closed", () => {
    expect(parseHoursRange("Closed")).toBeNull();
  });
});

describe("getShopOpenStatus (America/New_York)", () => {
  it("says 'opens today' on Tuesday morning before 11:00 AM EST", () => {
    // 2026-12-29 is a Tuesday; 14:30 UTC = 09:30 AM EST
    const status = getShopOpenStatus(new Date("2026-12-29T14:30:00Z"));
    expect(status.open).toBe(false);
    expect(status.label).toBe("Closed · opens today 11:00 AM");
  });

  it("says 'Open now' on Tuesday afternoon EST", () => {
    // 2026-12-29 19:00 UTC = 2:00 PM EST
    const status = getShopOpenStatus(new Date("2026-12-29T19:00:00Z"));
    expect(status.open).toBe(true);
    expect(status.closingSoon).toBe(false);
    expect(status.label).toBe("Open now · closes 7:00 PM");
  });

  it("says 'Closing soon' within 60 minutes of closing", () => {
    // 2026-12-29 23:30 UTC = 6:30 PM EST
    const status = getShopOpenStatus(new Date("2026-12-29T23:30:00Z"));
    expect(status.open).toBe(true);
    expect(status.closingSoon).toBe(true);
    expect(status.label).toBe("Closing soon · 7:00 PM");
  });

  it("says 'opens tomorrow' on Tuesday evening after 7:00 PM EST", () => {
    // 2026-12-30 01:00 UTC = Tuesday 2026-12-29 8:00 PM EST
    const status = getShopOpenStatus(new Date("2026-12-30T01:00:00Z"));
    expect(status.open).toBe(false);
    expect(status.label).toBe("Closed · opens tomorrow 11:00 AM");
  });

  it("says 'opens Tuesday' on Saturday evening after close", () => {
    // 2026-12-27 01:00 UTC = Saturday 2026-12-26 8:00 PM EST
    const status = getShopOpenStatus(new Date("2026-12-27T01:00:00Z"));
    expect(status.open).toBe(false);
    expect(status.label).toBe("Closed · opens Tuesday 11:00 AM");
  });

  it("says 'opens Tuesday' on Sunday afternoon", () => {
    // 2026-12-27 18:00 UTC = Sunday 1:00 PM EST
    const status = getShopOpenStatus(new Date("2026-12-27T18:00:00Z"));
    expect(status.open).toBe(false);
    expect(status.label).toBe("Closed · opens Tuesday 11:00 AM");
  });

  it("says 'opens tomorrow' on Monday afternoon", () => {
    // 2026-12-28 18:00 UTC = Monday 1:00 PM EST
    const status = getShopOpenStatus(new Date("2026-12-28T18:00:00Z"));
    expect(status.open).toBe(false);
    expect(status.label).toBe("Closed · opens tomorrow 11:00 AM");
  });

  it("handles summer EDT correctly", () => {
    // 2026-07-07 is a Tuesday; 15:00 UTC = 11:00 AM EDT (open)
    const status = getShopOpenStatus(new Date("2026-07-07T15:00:00Z"));
    expect(status.open).toBe(true);
    expect(status.label).toBe("Open now · closes 7:00 PM");
  });
});
