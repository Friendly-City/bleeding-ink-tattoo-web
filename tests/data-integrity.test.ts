import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ARTISTS } from "@/data/artists";
import { FAQS } from "@/data/faqs";
import { PORTFOLIO } from "@/data/portfolio";
import { SERVICES } from "@/data/services";
import { GUIDES, getGuide } from "@/data/guides";
import { FALLBACK_INSTAGRAM_POSTS } from "@/lib/instagram";
import { OG_IMAGE, POLICIES, SHOP, SITE_DESCRIPTION, SITE_URL, STUDIO_IMAGE } from "@/lib/constants";
import { cleanPunctuation } from "@/lib/utils";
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

  it("GUIDES has >= 3 unique local guides with >= 3 sections each, raster PNG images, and sitemap entries", () => {
    expect(GUIDES.length).toBeGreaterThanOrEqual(3);

    const slugs = new Set<string>();
    const expectedSlugs = [
      "first-tattoo-johnstown",
      "coverup-tattoo-guide",
      "tattoo-pricing-explained",
    ];

    for (const guide of GUIDES) {
      expect(slugs.has(guide.slug), `Duplicate guide slug: ${guide.slug}`).toBe(false);
      slugs.add(guide.slug);
      expect(guide.sections.length, `Guide ${guide.slug} should have >= 3 sections`).toBeGreaterThanOrEqual(3);
      expect(guide.image.endsWith(".png"), `Guide image should be raster PNG: ${guide.image}`).toBe(true);
      expect(publicFileExists(guide.image), `Missing guide image: ${guide.image}`).toBe(true);
      expect(getGuide(guide.slug)?.slug).toBe(guide.slug);
    }
    expect(getGuide("nonexistent-guide")).toBeUndefined();

    for (const slug of expectedSlugs) {
      expect(slugs.has(slug), `Missing expected guide slug: ${slug}`).toBe(true);
    }

    const entries = sitemap();
    const byUrl = new Map(entries.map((e) => [e.url, e]));

    const expectedUrls = [`${SITE_URL}/guides`, ...GUIDES.map((g) => `${SITE_URL}/guides/${g.slug}`)];
    for (const url of expectedUrls) {
      const entry = byUrl.get(url);
      expect(entry, `Missing sitemap entry for ${url}`).toBeDefined();
      expect(entry?.images?.length ?? 0, `Missing OG image in sitemap for ${url}`).toBeGreaterThanOrEqual(1);
      for (const img of entry?.images ?? []) {
        expect(img.endsWith(".png"), `Sitemap guide image must be raster PNG: ${img}`).toBe(true);
        expect(publicFileExists(img), `Missing sitemap guide image on disk: ${img}`).toBe(true);
      }
    }
  });

  it("cleanPunctuation preserves numeric/time ranges and replaces em-dashes with commas", () => {
    expect(cleanPunctuation("2\u20134 hr / session")).toBe("2-4 hr / session");
    expect(cleanPunctuation("15\u201330 min")).toBe("15-30 min");
    expect(cleanPunctuation("11:00 AM \u2013 7:00 PM")).toBe("11:00 AM - 7:00 PM");
    expect(cleanPunctuation("Custom \u2014 bold ink")).toBe("Custom, bold ink");
  });

  it("Navbar and MobileStickyCTA do not register scroll event listeners", () => {
    const scrollListenerPattern = /addEventListener\(\s*["']scroll["']/;
    for (const relPath of [
      "src/components/Navbar.tsx",
      "src/components/MobileStickyCTA.tsx",
    ]) {
      const source = readFileSync(path.resolve(__dirname, "..", relPath), "utf8");
      expect(
        scrollListenerPattern.test(source),
        `${relPath} must not register a scroll event listener`
      ).toBe(false);
    }
  });

  it("contains zero em-dashes in visible data and constant copy", () => {
    const serializedCopy = JSON.stringify({
      FAQS,
      GUIDES,
      SERVICES,
      ARTISTS,
      PORTFOLIO,
      POLICIES,
      SHOP,
      SITE_DESCRIPTION,
    });
    expect(serializedCopy.includes("\u2014")).toBe(false);

    const dataDir = path.resolve(__dirname, "../src/data");
    const filesToCheck = [
      ...readdirSync(dataDir)
        .filter((f) => f.endsWith(".ts"))
        .map((f) => path.join(dataDir, f)),
      path.resolve(__dirname, "../src/lib/constants.ts"),
    ];
    for (const filePath of filesToCheck) {
      const raw = readFileSync(filePath, "utf8");
      const codeOnly = raw.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
      expect(
        codeOnly.includes("\u2014"),
        `Found em-dash (\\u2014) in ${path.relative(path.resolve(__dirname, ".."), filePath)}`
      ).toBe(false);
    }
  });

  it("contains zero legacy color tokens anywhere in src/", () => {
    const legacyTokens = /\b(BLEED_RED|BLEED_RED_BRIGHT|INK_BLACK|BONE_WHITE|ASH_GRAY|GOLD)\b/;
    const srcDir = path.resolve(__dirname, "../src");

    function walk(dir: string): string[] {
      const entries = readdirSync(dir, { withFileTypes: true });
      const files: string[] = [];
      for (const entry of entries) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          files.push(...walk(full));
        } else if (/\.(ts|tsx|css)$/.test(entry.name)) {
          files.push(full);
        }
      }
      return files;
    }

    for (const filePath of walk(srcDir)) {
      const content = readFileSync(filePath, "utf8");
      expect(
        legacyTokens.test(content),
        `Legacy color token found in ${path.relative(srcDir, filePath)}`
      ).toBe(false);
    }
  });
});
