/**
 * Per-page metadata builder — keeps title/description/OG/Twitter/robots consistent
 * across every page while allowing per-page customization.
 */

import type { Metadata } from "next";
import { SHOP, SITE_URL, SITE_DESCRIPTION } from "@/lib/constants";
import { pickFeaturedPhoto } from "@/lib/featured-photo";

export interface PageMeta {
  /** Page title — layout's title.template appends site name unless titleAbsolute is true. */
  title: string;
  /** Render the exact title without appending the layout's title.template suffix. */
  titleAbsolute?: boolean;
  /** Page-specific description; falls back to SITE_DESCRIPTION if omitted. */
  description?: string;
  /** Canonical path (e.g. "/artists"). Default: "/" */
  path?: string;
  /** Optional image override (1200x630 PNG recommended). */
  image?: string;
  /** Artist slug — picks a real photo of that artist for OG cards. */
  artist?: string;
  /** Style filter — picks a photo of that style for OG cards. */
  style?: string;
  /** Defaults to true. Set false to emit noindex. */
  indexable?: boolean;
  /** Optional keywords for the meta keywords tag. */
  keywords?: string[];
  /** Explicit robots override (takes precedence over indexable). */
  robots?: Metadata["robots"];
}

export function buildMetadata({
  title,
  titleAbsolute = false,
  description,
  path = "/",
  image,
  artist,
  style,
  indexable = true,
  keywords,
  robots,
}: PageMeta): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  const desc = description ?? SITE_DESCRIPTION;
  const img = image ?? pickFeaturedPhoto({ artist, style });
  const resolvedRobots =
    robots ?? (indexable ? { index: true, follow: true } : { index: false, follow: true });

  return {
    title: titleAbsolute ? { absolute: title } : title,
    description: desc,
    keywords,
    alternates: { canonical: url },
    robots: resolvedRobots,
    openGraph: {
      type: "website",
      url,
      siteName: SHOP.name,
      title,
      description: desc,
      images: [{ url: img, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
      images: [img],
    },
  };
}
