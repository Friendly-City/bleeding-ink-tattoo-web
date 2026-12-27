import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ARTISTS } from "@/data/artists";
import { PORTFOLIO } from "@/data/portfolio";
import { SERVICES } from "@/data/services";
import { FALLBACK_INSTAGRAM_POSTS } from "@/lib/instagram";
import { OG_IMAGE, STUDIO_IMAGE } from "@/lib/constants";
import { toLocalWebpPath } from "@/components/OptimizedPhoto";
import sitemap from "@/app/sitemap";

const PUBLIC_DIR = path.resolve(__dirname, "../public");

function publicFileExists(webPath: string): boolean {
  const clean = webPath.replace(/^https?:\/\/[^/]+/, "").replace(/^\//, "");
  return existsSync(path.join(PUBLIC_DIR, clean));
}

describe("Static asset & data integrity", () => {
  it("has all required favicon, apple-touch, logo, studio, and default OG assets on disk", () => {
    const required = [
      "/favicon.ico",
      "/icons/apple-touch-icon.png",
      "/icons/icon-512.png",
      "/icons/logo.png",
      OG_IMAGE,
      STUDIO_IMAGE,
    ];
    for (const asset of required) {
      expect(publicFileExists(asset), `Missing required asset: ${asset}`).toBe(true);
    }
  });

  it("every PORTFOLIO entry references an existing artist and unique existing image file", () => {
    const artistSlugs = new Set(ARTISTS.map((a) => a.slug));
    const seenImages = new Set<string>();

    expect(PORTFOLIO.length).toBeGreaterThanOrEqual(6);
    for (const piece of PORTFOLIO) {
      expect(artistSlugs.has(piece.artist), `Unknown artist slug: ${piece.artist}`).toBe(true);
      expect(piece.imageUrl, `Missing imageUrl on ${piece.id}`).toBeTruthy();
      if (piece.imageUrl) {
        expect(publicFileExists(piece.imageUrl), `Missing portfolio file: ${piece.imageUrl}`).toBe(true);
        expect(seenImages.has(piece.imageUrl), `Duplicate portfolio image: ${piece.imageUrl}`).toBe(false);
        seenImages.add(piece.imageUrl);
      }
    }
  });

  it("every SERVICES image, ARTISTS photo, and FALLBACK_INSTAGRAM_POSTS image exists on disk", () => {
    for (const svc of SERVICES) {
      if (svc.image) {
        expect(publicFileExists(svc.image), `Missing service image: ${svc.image}`).toBe(true);
      }
    }
    for (const artist of ARTISTS) {
      if (artist.photo) {
        expect(publicFileExists(artist.photo), `Missing artist photo: ${artist.photo}`).toBe(true);
      }
    }
    for (const post of FALLBACK_INSTAGRAM_POSTS) {
      expect(publicFileExists(post.image), `Missing IG fallback image: ${post.image}`).toBe(true);
    }
  });

  it("every sitemap image exists on disk and uses raster PNG (not SVG)", () => {
    const entries = sitemap();
    expect(entries.length).toBeGreaterThanOrEqual(12);
    for (const entry of entries) {
      for (const img of entry.images ?? []) {
        expect(img.endsWith(".png"), `Sitemap OG image should be raster PNG: ${img}`).toBe(true);
        expect(publicFileExists(img), `Missing sitemap image: ${img}`).toBe(true);
      }
    }
  });

  it("rewrites only relative local /images/ raster paths to .webp", () => {
    expect(toLocalWebpPath("/images/portfolio/isiah/leopard-sleeve.jpg")).toBe(
      "/images/portfolio/isiah/leopard-sleeve.webp"
    );
    expect(toLocalWebpPath("/images/portfolio/isiah/piece.JPEG")).toBe(
      "/images/portfolio/isiah/piece.webp"
    );
    expect(toLocalWebpPath("/images/portfolio/isiah/piece.PNG")).toBe(
      "/images/portfolio/isiah/piece.webp"
    );
    expect(toLocalWebpPath("https://cdn.behold.pictures/a.jpg")).toBeNull();
    expect(toLocalWebpPath("http://example.com/images/a.jpg")).toBeNull();
    expect(toLocalWebpPath("data:image/jpeg;base64,abc")).toBeNull();
    expect(toLocalWebpPath("/images/foo.webp")).toBeNull();
    expect(toLocalWebpPath("/images/foo.svg")).toBeNull();
    expect(toLocalWebpPath("/icons/logo.png")).toBeNull();
    expect(toLocalWebpPath("/images/../icons/logo.png")).toBeNull();
  });

  it("every local /images/ raster asset in STUDIO_IMAGE, PORTFOLIO, SERVICES, ARTISTS, and FALLBACK_INSTAGRAM_POSTS has a .webp companion on disk", () => {
    const candidates: string[] = [
      STUDIO_IMAGE,
      ...PORTFOLIO.map((p) => p.imageUrl).filter((u): u is string => Boolean(u)),
      ...SERVICES.map((s) => s.image).filter((u): u is string => Boolean(u)),
      ...ARTISTS.map((a) => a.photo).filter((u): u is string => Boolean(u)),
      ...FALLBACK_INSTAGRAM_POSTS.map((p) => p.image),
    ];

    const localAssets = Array.from(
      new Set(candidates.filter((src) => toLocalWebpPath(src) !== null))
    );

    expect(localAssets.length).toBeGreaterThanOrEqual(16);
    for (const asset of localAssets) {
      const webp = toLocalWebpPath(asset)!;
      expect(publicFileExists(webp), `Missing WebP companion for ${asset}: ${webp}`).toBe(true);
    }
  });
});
