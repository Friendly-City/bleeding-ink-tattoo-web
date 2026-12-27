import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FALLBACK_INSTAGRAM_POSTS, fetchInstagramPosts } from "@/lib/instagram";
import { isValidGlossGeniusUrl } from "@/components/GlossGeniusEmbed";

describe("fetchInstagramPosts (zero-cookie IG feed connector)", () => {
  const origEnv = { ...process.env };

  beforeEach(() => {
    delete process.env.BEHOLD_FEED_URL;
    delete process.env.INSTAGRAM_ACCESS_TOKEN;
  });

  afterEach(() => {
    process.env = { ...origEnv };
    vi.restoreAllMocks();
  });

  it("falls back cleanly to verified local posts when no IG env vars are configured", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const res = await fetchInstagramPosts(6);
    expect(res.source).toBe("fallback");
    expect(res.posts).toHaveLength(6);
    expect(res.posts[0]?.image).toBe(FALLBACK_INSTAGRAM_POSTS[0]?.image);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("loads and normalizes posts from BEHOLD_FEED_URL when configured", async () => {
    process.env.BEHOLD_FEED_URL = "https://feeds.behold.so/test123";
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          posts: [
            {
              id: "p1",
              mediaType: "VIDEO",
              thumbnailUrl: "https://cdn.behold.pictures/thumb1.jpg",
              permalink: "https://www.instagram.com/reel/ABC123/",
              prunedCaption: "Fresh coverup session #johnstown #ink",
            },
          ],
        }),
        { status: 200 }
      )
    );

    const res = await fetchInstagramPosts(6);
    expect(res.source).toBe("behold");
    expect(res.posts).toHaveLength(1);
    expect(res.posts[0]?.caption).toBe("Fresh coverup session");
    expect(res.posts[0]?.style).toBe("Reel");
  });

  it("loads posts from Meta Instagram Graph API when INSTAGRAM_ACCESS_TOKEN is set", async () => {
    process.env.INSTAGRAM_ACCESS_TOKEN = "IGQWRP_test_token_value_12345";
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          data: [
            {
              id: "g1",
              media_type: "IMAGE",
              media_url: "https://scontent.cdninstagram.com/pic1.jpg",
              permalink: "https://www.instagram.com/p/XYZ789/",
              caption: "Color rose sleeve piece #tattoo",
            },
          ],
        }),
        { status: 200 }
      )
    );

    const res = await fetchInstagramPosts(6);
    expect(res.source).toBe("graph-api");
    expect(res.posts).toHaveLength(1);
    expect(res.posts[0]?.caption).toBe("Color rose sleeve piece");
  });

  it("rejects non-behold URLs and falls back gracefully on upstream errors", async () => {
    process.env.BEHOLD_FEED_URL = "https://evil.example.com/feed";
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const res = await fetchInstagramPosts(6);
    expect(res.source).toBe("fallback");
    expect(fetchSpy).not.toHaveBeenCalled();

    process.env.BEHOLD_FEED_URL = "https://feeds.behold.so/broken";
    fetchSpy.mockResolvedValue(new Response("error", { status: 503 }));
    const res2 = await fetchInstagramPosts(6);
    expect(res2.source).toBe("fallback");
  });
});

describe("isValidGlossGeniusUrl", () => {
  it("accepts real HTTPS GlossGenius URLs and rejects placeholders or other domains", () => {
    expect(isValidGlossGeniusUrl("https://bleedinginktattoo.glossgenius.com/services")).toBe(true);
    expect(isValidGlossGeniusUrl("https://app.glossgenius.com/booking/bleeding-ink")).toBe(true);
    expect(isValidGlossGeniusUrl("https://app.glossgenius.com/booking/your-studio-slug")).toBe(false);
    expect(isValidGlossGeniusUrl("http://bleedinginktattoo.glossgenius.com")).toBe(false);
    expect(isValidGlossGeniusUrl("https://example.com/glossgenius")).toBe(false);
    expect(isValidGlossGeniusUrl("")).toBe(false);
    expect(isValidGlossGeniusUrl(undefined)).toBe(false);
  });
});
