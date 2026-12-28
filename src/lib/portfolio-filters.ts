/**
 * Portfolio filtering & body placement normalization helpers.
 * Shared across PortfolioGrid and unit tests.
 */

import type { PortfolioPiece } from "@/types";

export type PlacementGroup = "Arm" | "Hand" | "Leg" | "Neck" | "Other";

const PLACEMENT_ORDER: readonly PlacementGroup[] = [
  "Arm",
  "Hand",
  "Leg",
  "Neck",
  "Other",
];

/**
 * Normalize granular tattoo placement labels (e.g. "Forearm", "Upper arm",
 * "Thigh", "Ankle") into canonical body placement filter groups.
 */
export function normalizePlacementGroup(placement: string): PlacementGroup {
  const normalized = placement.trim().toLowerCase();

  if (
    normalized === "arm" ||
    normalized.includes("forearm") ||
    normalized.includes("upper arm") ||
    normalized.includes("sleeve") ||
    normalized === "shoulder" ||
    normalized === "bicep" ||
    normalized === "wrist"
  ) {
    return "Arm";
  }

  if (
    normalized === "leg" ||
    normalized.includes("thigh") ||
    normalized.includes("ankle") ||
    normalized.includes("calf") ||
    normalized.includes("shin")
  ) {
    return "Leg";
  }

  if (
    normalized === "hand" ||
    normalized.includes("hand") ||
    normalized.includes("finger")
  ) {
    return "Hand";
  }

  if (
    normalized === "neck" ||
    normalized.includes("neck") ||
    normalized === "throat"
  ) {
    return "Neck";
  }

  return "Other";
}

/**
 * Return sorted unique placement groups present in the provided pieces.
 */
export function getPlacementGroups(pieces: PortfolioPiece[]): PlacementGroup[] {
  const present = new Set<PlacementGroup>(
    pieces.map((piece) => normalizePlacementGroup(piece.placement))
  );
  return PLACEMENT_ORDER.filter((group) => present.has(group));
}

export interface PortfolioFilterOptions {
  style?: string | null;
  placement?: PlacementGroup | null;
  artist?: string | null;
}

/**
 * Filter portfolio pieces by style, normalized placement group, and artist slug.
 */
export function filterPortfolio(
  pieces: PortfolioPiece[],
  filters: PortfolioFilterOptions
): PortfolioPiece[] {
  const styleFilter = filters.style?.trim().toLowerCase() || null;
  const placementFilter = filters.placement ?? null;
  const artistFilter = filters.artist?.trim() || null;

  return pieces.filter((piece) => {
    if (styleFilter && piece.style.toLowerCase() !== styleFilter) {
      return false;
    }
    if (
      placementFilter &&
      normalizePlacementGroup(piece.placement) !== placementFilter
    ) {
      return false;
    }
    if (artistFilter && piece.artist !== artistFilter) {
      return false;
    }
    return true;
  });
}

/**
 * Append an inch prime mark when a piece size contains digits without a unit.
 */
export function formatPieceSize(sizeInches: string): string {
  return /\d/.test(sizeInches) &&
    !sizeInches.includes("″") &&
    !sizeInches.includes('"')
    ? `${sizeInches}″`
    : sizeInches;
}
