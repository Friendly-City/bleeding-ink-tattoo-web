/**
 * Live Google Places API (New) v1 reviews loader with seamless demo fallback.
 *
 * - Reads GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID via readServerEnv().
 * - Resolves reviewUrl with strict precedence:
 *     1. Valid HTTPS NEXT_PUBLIC_GOOGLE_REVIEW_URL
 *     2. POLICIES.googleReviewUrl (if valid HTTPS)
 *     3. https://search.google.com/local/writereview?placeid=<GOOGLE_PLACE_ID>
 *     4. ""
 * - Falls back cleanly to 3 clearly disclosed demo reviews on unconfigured env,
 *   HTTP errors, timeouts, invalid JSON, or empty usable reviews.
 */

import { POLICIES } from "@/lib/constants";
import { readServerEnv } from "@/lib/email";

export interface StudioReview {
  id: string;
  name: string;
  initials: string;
  location?: string;
  rating: number;
  style: string;
  text: string;
}

export interface StudioReviewsPayload {
  source: "google" | "demo";
  rating?: number;
  userRatingCount?: number;
  reviewUrl: string;
  reviews: StudioReview[];
}

export const DEMO_REVIEWS: StudioReview[] = [
  {
    id: "demo-mt",
    name: "Marcus T. (demo)",
    initials: "MT",
    location: "Johnstown, PA",
    rating: 5,
    style: "Coverup",
    text: "Had an old piece I needed gone, and Isiah reworked it into something I'm proud to show off. Bold lines, clean saturation, looks like it was always meant to be there.",
  },
  {
    id: "demo-sk",
    name: "Sarah K. (demo)",
    initials: "SK",
    location: "Richland",
    rating: 5,
    style: "Color Work",
    text: "Super welcoming studio right inside the Galleria. Took the time to dial in the placement and color palette before any ink went down, and made sure I was comfortable the whole session.",
  },
  {
    id: "demo-dr",
    name: "Devon R. (demo)",
    initials: "DR",
    location: "Westmont",
    rating: 5,
    style: "Black & Grey",
    text: "Walked in for a consultation and booked my forearm piece the same week. No attitude, fair quote upfront, and healed super clean.",
  },
];

interface GooglePlaceReviewRaw {
  rating?: unknown;
  text?: { text?: unknown };
  authorAttribution?: { displayName?: unknown };
  relativePublishTimeDescription?: unknown;
}

interface GooglePlaceResponseRaw {
  rating?: unknown;
  userRatingCount?: unknown;
  reviews?: unknown;
}

function safeHttpsUrl(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || /\s/.test(trimmed)) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return null;
    if (parsed.username || parsed.password) return null;
    return trimmed;
  } catch {
    return null;
  }
}

function makeInitials(displayName: string): string {
  const parts = displayName
    .split(/\s+/)
    .map((part) => part.replace(/^[^\p{L}\p{N}]+/u, ""))
    .filter(Boolean);

  if (parts.length >= 2) {
    const first = [...parts[0]!][0] ?? "";
    const second = [...parts[1]!][0] ?? "";
    const combined = `${first}${second}`.toUpperCase();
    if (combined) return combined;
  }

  if (parts.length === 1) {
    const chars = [...parts[0]!.replace(/[^\p{L}\p{N}]/gu, "")].slice(0, 2).join("").toUpperCase();
    if (chars) return chars;
  }

  return "GC";
}

function resolveReviewUrl(
  envReviewUrl: string | undefined,
  placeId: string | undefined
): string {
  const fromEnv = safeHttpsUrl(envReviewUrl);
  if (fromEnv) return fromEnv;

  const fromPolicy = safeHttpsUrl(POLICIES.googleReviewUrl);
  if (fromPolicy) return fromPolicy;

  if (placeId) {
    return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`;
  }

  return "";
}

export async function fetchStudioReviews(): Promise<StudioReviewsPayload> {
  const apiKey = (await readServerEnv("GOOGLE_PLACES_API_KEY"))?.trim();
  const placeId = (await readServerEnv("GOOGLE_PLACE_ID"))?.trim();
  const envReviewUrl =
    process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL?.trim() ||
    (await readServerEnv("NEXT_PUBLIC_GOOGLE_REVIEW_URL"));
  const reviewUrl = resolveReviewUrl(envReviewUrl, placeId);

  if (!apiKey || !placeId) {
    return {
      source: "demo",
      reviewUrl,
      reviews: DEMO_REVIEWS,
    };
  }

  try {
    const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`;
    const resp = await fetch(endpoint, {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "rating,userRatingCount,reviews",
      },
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(4000),
    });

    if (!resp.ok) {
      return { source: "demo", reviewUrl, reviews: DEMO_REVIEWS };
    }

    const data = (await resp.json()) as GooglePlaceResponseRaw;
    const rawReviews = Array.isArray(data?.reviews)
      ? (data.reviews as GooglePlaceReviewRaw[])
      : [];

    const normalized: StudioReview[] = [];
    for (let i = 0; i < rawReviews.length; i++) {
      const item = rawReviews[i];
      const text = typeof item?.text?.text === "string" ? item.text.text.trim() : "";
      if (!text) continue;

      const authorRaw =
        typeof item?.authorAttribution?.displayName === "string"
          ? item.authorAttribution.displayName.trim()
          : "";
      const name = authorRaw || "Google Reviewer";
      const relativeTime =
        typeof item?.relativePublishTimeDescription === "string"
          ? item.relativePublishTimeDescription.trim()
          : "";
      const rawRating = item?.rating;
      const rating =
        typeof rawRating === "number" && Number.isFinite(rawRating)
          ? Math.max(1, Math.min(5, Math.round(rawRating)))
          : 5;

      normalized.push({
        id: `google-${i}-${makeInitials(name)}`,
        name,
        initials: makeInitials(name),
        location: relativeTime || undefined,
        rating,
        style: "Google Review",
        text,
      });
    }

    if (normalized.length === 0) {
      return { source: "demo", reviewUrl, reviews: DEMO_REVIEWS };
    }

    const highRated = normalized.filter((r) => r.rating >= 4);
    const remaining = normalized.filter((r) => r.rating < 4);
    const topReviews = [...highRated, ...remaining].slice(0, 3);

    const rating =
      typeof data.rating === "number" &&
      Number.isFinite(data.rating) &&
      data.rating > 0 &&
      data.rating <= 5
        ? data.rating
        : undefined;
    const userRatingCount =
      typeof data.userRatingCount === "number" &&
      Number.isInteger(data.userRatingCount) &&
      data.userRatingCount > 0
        ? data.userRatingCount
        : undefined;

    return {
      source: "google",
      rating,
      userRatingCount,
      reviewUrl,
      reviews: topReviews,
    };
  } catch {
    return {
      source: "demo",
      reviewUrl,
      reviews: DEMO_REVIEWS,
    };
  }
}
