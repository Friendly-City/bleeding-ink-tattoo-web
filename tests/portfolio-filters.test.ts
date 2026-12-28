import { describe, expect, it } from "vitest";
import { PORTFOLIO } from "@/data/portfolio";
import {
  filterPortfolio,
  getPlacementGroups,
  normalizePlacementGroup,
} from "@/lib/portfolio-filters";

describe("portfolio-filters", () => {
  describe("normalizePlacementGroup", () => {
    it("maps arm placements case-insensitively to Arm", () => {
      expect(normalizePlacementGroup("Forearm")).toBe("Arm");
      expect(normalizePlacementGroup("Upper arm")).toBe("Arm");
      expect(normalizePlacementGroup("upper arm")).toBe("Arm");
      expect(normalizePlacementGroup("FOREARM")).toBe("Arm");
    });

    it("maps leg placements case-insensitively to Leg", () => {
      expect(normalizePlacementGroup("Thigh")).toBe("Leg");
      expect(normalizePlacementGroup("Ankle")).toBe("Leg");
      expect(normalizePlacementGroup("thigh")).toBe("Leg");
      expect(normalizePlacementGroup("ANKLE")).toBe("Leg");
    });

    it("maps Hand and Neck case-insensitively", () => {
      expect(normalizePlacementGroup("Hand")).toBe("Hand");
      expect(normalizePlacementGroup("hand")).toBe("Hand");
      expect(normalizePlacementGroup("Neck")).toBe("Neck");
      expect(normalizePlacementGroup("neck")).toBe("Neck");
    });

    it("maps ungrouped placements such as Ribs to Other", () => {
      expect(normalizePlacementGroup("Ribs")).toBe("Other");
      expect(normalizePlacementGroup("ribs")).toBe("Other");
      expect(normalizePlacementGroup("Chest")).toBe("Other");
    });
  });

  describe("getPlacementGroups", () => {
    it("returns sorted unique placement groups covering all 15 portfolio pieces", () => {
      expect(PORTFOLIO).toHaveLength(15);
      expect(getPlacementGroups(PORTFOLIO)).toEqual([
        "Arm",
        "Hand",
        "Leg",
        "Neck",
      ]);
    });
  });

  describe("filterPortfolio", () => {
    it("returns all pieces when filters are empty or null", () => {
      expect(filterPortfolio(PORTFOLIO, {})).toHaveLength(PORTFOLIO.length);
      expect(
        filterPortfolio(PORTFOLIO, {
          style: null,
          placement: null,
          artist: null,
        })
      ).toHaveLength(PORTFOLIO.length);
    });

    it("composes style, placement, and artist filters accurately", () => {
      const armBlackwork = filterPortfolio(PORTFOLIO, {
        style: "Blackwork",
        placement: "Arm",
      });

      expect(armBlackwork.length).toBeGreaterThan(0);
      expect(
        armBlackwork.every(
          (piece) =>
            piece.style === "Blackwork" &&
            normalizePlacementGroup(piece.placement) === "Arm"
        )
      ).toBe(true);
      expect(armBlackwork.map((piece) => piece.id)).toEqual([
        "isiah-gothic-cathedral-arm",
        "isiah-bats-forearm",
      ]);

      const neckBlackworkByIsiah = filterPortfolio(PORTFOLIO, {
        style: "Blackwork",
        placement: "Neck",
        artist: "isiah-jackson",
      });
      expect(neckBlackworkByIsiah.map((piece) => piece.id)).toEqual([
        "isiah-swallow-neck",
      ]);

      const noMatches = filterPortfolio(PORTFOLIO, {
        style: "Fine Line",
        placement: "Neck",
      });
      expect(noMatches).toEqual([]);
    });
  });
});
