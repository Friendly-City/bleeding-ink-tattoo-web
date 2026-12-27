/**
 * Zero-cookie Instagram feed loader for InstagramFeed.tsx.
 *
 * Resolution order (zero scraping, zero Chrome cookies):
 *   1. BEHOLD_FEED_URL — Behold.so official Meta OAuth JSON feed
 *   2. INSTAGRAM_ACCESS_TOKEN — Official Meta Instagram Graph API (/me/media)
 *   3. FALLBACK_INSTAGRAM_POSTS — 6 verified local @ibleedink_600 photos + reel links
 *
 * Any network failure or unconfigured environment falls back seamlessly so the
 * home page never breaks.
 */

import { STUDIO_IMAGE } from "@/lib/constants";
import { readServerEnv } from "@/lib/email";

export interface InstagramPost {
  id: string;
  image: string;
  caption: string;
  style: string;
  href: string;
}

export const FALLBACK_INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: "DbwCcvsJfMp",
    image: "/images/portfolio/isiah/nosferatu-forearm.jpg",
    caption: "Black-and-grey Nosferatu forearm portrait",
    style: "Black & Grey",
    href: "https://www.instagram.com/reel/DbwCcvsJfMp/",
  },
  {
    id: "Db4ouQDh_mB",
    image: STUDIO_IMAGE,
    caption: "Behind the chair inside Bleeding Ink at the Johnstown Galleria",
    style: "The Studio",
    href: "https://www.instagram.com/reel/Db4ouQDh_mB/",
  },
  {
    id: "Dbwo6UrxaMd",
    image: "/images/portfolio/isiah/mummies-upper-arm.jpg",
    caption: "See No Evil mummies upper-arm composition",
    style: "Black & Grey",
    href: "https://www.instagram.com/reel/Dbwo6UrxaMd/",
  },
  {
    id: "DboD1JlRD1X",
    image: "/images/portfolio/isiah/rosary-lilies-forearm.jpg",
    caption: "Lilies with pink rosary beads on the forearm",
    style: "Color",
    href: "https://www.instagram.com/reel/DboD1JlRD1X/",
  },
  {
    id: "DbxUqMCxU5l",
    image: "/images/portfolio/isiah/roses-forearm.jpg",
    caption: "Crimson roses and heart vine forearm work",
    style: "Color",
    href: "https://www.instagram.com/reel/DbxUqMCxU5l/",
  },
  {
    id: "DcKnY34x1qH",
    image: "/images/portfolio/isiah/bats-forearm.jpg",
    caption: "Night flight bats blackwork forearm piece",
    style: "Blackwork",
    href: "https://www.instagram.com/reel/DcKnY34x1qH/",
  },
];

function cleanCaption(raw: string | undefined): string {
  if (!raw) return "Fresh work from Bleeding Ink";
  const singleLine = raw
    .replace(/#[A-Za-z0-9_]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!singleLine) return "Fresh work from Bleeding Ink";
  return singleLine.length > 90 ? `${singleLine.slice(0, 87).trim()}…` : singleLine;
}

function isSafeHttpsUrl(raw: string | undefined, allowedSuffixes?: string[]): raw is string {
  if (!raw) return false;
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:") return false;
    if (allowedSuffixes && !allowedSuffixes.some((s) => u.hostname === s || u.hostname.endsWith(`.${s}`))) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

interface BeholdRawPost {
  id?: string;
  permalink?: string;
  mediaType?: string;
  mediaUrl?: string;
  thumbnailUrl?: string;
  prunedCaption?: string;
  caption?: string;
  sizes?: { medium?: { mediaUrl?: string }; large?: { mediaUrl?: string } };
}

interface GraphRawPost {
  id?: string;
  permalink?: string;
  media_type?: string;
  media_url?: string;
  thumbnail_url?: string;
  caption?: string;
}

export async function fetchInstagramPosts(limit = 6): Promise<{
  posts: InstagramPost[];
  source: "behold" | "graph-api" | "fallback";
}> {
  // 1. Behold.so official OAuth JSON feed
  const beholdUrl = await readServerEnv("BEHOLD_FEED_URL");
  if (isSafeHttpsUrl(beholdUrl, ["behold.so"])) {
    try {
      const resp = await fetch(beholdUrl, {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(4000),
      });
      if (resp.ok) {
        const json = (await resp.json()) as { posts?: BeholdRawPost[] } | BeholdRawPost[];
        const list = Array.isArray(json) ? json : json.posts ?? [];
        const normalized: InstagramPost[] = [];
        for (const item of list) {
          const img =
            item.sizes?.medium?.mediaUrl ??
            (item.mediaType === "VIDEO" ? item.thumbnailUrl : item.mediaUrl) ??
            item.thumbnailUrl ??
            item.mediaUrl;
          if (!isSafeHttpsUrl(img) || !isSafeHttpsUrl(item.permalink, ["instagram.com"])) {
            continue;
          }
          normalized.push({
            id: item.id ?? item.permalink,
            image: img,
            caption: cleanCaption(item.prunedCaption ?? item.caption),
            style: item.mediaType === "VIDEO" ? "Reel" : "Fresh Ink",
            href: item.permalink,
          });
          if (normalized.length >= limit) break;
        }
        if (normalized.length > 0) {
          return { posts: normalized, source: "behold" };
        }
      }
    } catch {
      // Fall through cleanly
    }
  }

  // 2. Direct Meta Instagram Graph API
  const igToken = await readServerEnv("INSTAGRAM_ACCESS_TOKEN");
  if (igToken && igToken.length > 10) {
    try {
      const endpoint = `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&limit=${limit}`;
      const resp = await fetch(endpoint, {
        headers: { Authorization: `Bearer ${igToken}` },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(4000),
      });
      if (resp.ok) {
        const json = (await resp.json()) as { data?: GraphRawPost[] };
        const normalized: InstagramPost[] = [];
        for (const item of json.data ?? []) {
          const img =
            item.media_type === "VIDEO"
              ? item.thumbnail_url ?? item.media_url
              : item.media_url ?? item.thumbnail_url;
          if (!isSafeHttpsUrl(img) || !isSafeHttpsUrl(item.permalink, ["instagram.com"])) {
            continue;
          }
          normalized.push({
            id: item.id ?? item.permalink,
            image: img,
            caption: cleanCaption(item.caption),
            style: item.media_type === "VIDEO" ? "Reel" : "Fresh Ink",
            href: item.permalink,
          });
          if (normalized.length >= limit) break;
        }
        if (normalized.length > 0) {
          return { posts: normalized, source: "graph-api" };
        }
      }
    } catch {
      // Fall through cleanly
    }
  }

  return { posts: FALLBACK_INSTAGRAM_POSTS.slice(0, limit), source: "fallback" };
}
