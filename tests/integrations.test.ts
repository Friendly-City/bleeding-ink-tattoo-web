import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isValidGiftCardUrl } from "@/lib/gift-cards";
import { fetchStudioReviews } from "@/lib/reviews";
import { verifyTurnstileToken } from "@/lib/turnstile";
import sitemap from "@/app/sitemap";
import { SITE_URL } from "@/lib/constants";

describe("isValidGiftCardUrl", () => {
  it("accepts valid HTTPS gift card URLs on allowlisted hosts and subdomains", () => {
    const validUrls = [
      "https://squareup.com/gift/ABC123XYZ456",
      "https://app.squareup.com/gift/ABC123XYZ456/order",
      "https://bleeding-ink.square.site/s/gift-cards",
      "https://bleedingink.glossgenius.com/gift-cards",
      "https://glossgenius.com/bleeding-ink/gift-cards",
      "https://buy.stripe.com/8wM123abcXYZ",
      "https://checkout.stripe.com/c/pay/cs_live_a1b2c3",
    ];

    for (const url of validUrls) {
      expect(isValidGiftCardUrl(url), `Expected valid: ${url}`).toBe(true);
    }
  });

  it("rejects undefined, empty, whitespace-only, or padded URLs", () => {
    expect(isValidGiftCardUrl(undefined)).toBe(false);
    expect(isValidGiftCardUrl("")).toBe(false);
    expect(isValidGiftCardUrl("   ")).toBe(false);
    expect(isValidGiftCardUrl(" https://squareup.com/gift/ABC123XYZ456")).toBe(false);
    expect(isValidGiftCardUrl("https://squareup.com/gift/ABC123XYZ456 ")).toBe(false);
  });

  it("rejects non-HTTPS schemes, javascript:, data:, and credentialed URLs", () => {
    const invalidSchemes = [
      "javascript:alert(1)",
      "JAVASCRIPT:alert(1)",
      "data:text/html,<script>alert(1)</script>",
      "http://squareup.com/gift/ABC123XYZ456",
      "http://bleedingink.square.site/gift-cards",
      "http://buy.stripe.com/8wM123abcXYZ",
      "https://user:pass@squareup.com/gift/ABC123XYZ456",
      "not-a-url",
    ];

    for (const url of invalidSchemes) {
      expect(isValidGiftCardUrl(url), `Expected rejected: ${url}`).toBe(false);
    }
  });

  it("rejects unknown domains and lookalike subdomains", () => {
    const untrustedHosts = [
      "https://evil.example.com",
      "https://evil.example.com/gift-cards",
      "https://evil-squareup.com/gift/ABC123XYZ456",
      "https://squareup.com.evil.org/gift/ABC123XYZ456",
      "https://notglossgenius.com/gift-cards",
      "https://stripe.com/gift-cards",
      "https://fake.stripe.com/gift-cards",
    ];

    for (const url of untrustedHosts) {
      expect(isValidGiftCardUrl(url), `Expected rejected: ${url}`).toBe(false);
    }
  });

  it("rejects placeholder slugs and encoded placeholder strings", () => {
    const placeholders = [
      "https://squareup.com/gift/your-studio-slug",
      "https://squareup.com/gift/YOUR-STUDIO-123",
      "https://squareup.com/gift/your%2Dstudio-slug",
      "https://bleedingink.square.site/your-shop",
      "https://bleedingink.glossgenius.com/gift-cards/example",
      "https://buy.stripe.com/placeholder",
      "https://checkout.stripe.com/c/pay/placeholder123",
      "https://squareup.com/gift/%E0%A4%A",
    ];

    for (const url of placeholders) {
      expect(isValidGiftCardUrl(url), `Expected rejected: ${url}`).toBe(false);
    }
  });
});

describe("conversion pages sitemap registration", () => {
  it("lists /flash and /gift-cards with raster PNG OG images", () => {
    const entries = sitemap();
    for (const path of ["/flash", "/gift-cards"]) {
      const entry = entries.find((e) => e.url === `${SITE_URL}${path}`);
      expect(entry, `Missing sitemap entry for ${path}`).toBeDefined();
      expect(entry?.images?.length ?? 0).toBeGreaterThanOrEqual(1);
      for (const img of entry?.images ?? []) {
        expect(img.endsWith(".png"), `Expected raster PNG OG image for ${path}: ${img}`).toBe(true);
      }
    }
  });
});

describe("fetchStudioReviews", () => {
  const origEnv = { ...process.env };

  beforeEach(() => {
    delete process.env.GOOGLE_PLACES_API_KEY;
    delete process.env.GOOGLE_PLACE_ID;
    delete process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL;
  });

  afterEach(() => {
    process.env = { ...origEnv };
    vi.restoreAllMocks();
  });

  it("returns 3 disclosed demo reviews with zero network calls when API key or place ID is unset", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const result = await fetchStudioReviews();

    expect(result.source).toBe("demo");
    expect(result.reviews).toHaveLength(3);
    expect(result.reviews.every((r) => r.name.includes("(demo)"))).toBe(true);
    expect(result.reviewUrl).toBe("");
    expect(fetchSpy).not.toHaveBeenCalled();

    process.env.GOOGLE_PLACE_ID = "ChIJtest123";
    const missingKeyResult = await fetchStudioReviews();
    expect(missingKeyResult.source).toBe("demo");
    expect(missingKeyResult.reviewUrl).toBe(
      "https://search.google.com/local/writereview?placeid=ChIJtest123"
    );
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("normalizes live Google Places API v1 JSON and resolves reviewUrl precedence", async () => {
    process.env.GOOGLE_PLACES_API_KEY = "AIzaTestKey";
    process.env.GOOGLE_PLACE_ID = "ChIJplace456";

    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          rating: 4.9,
          userRatingCount: 42,
          reviews: [
            {
              rating: 2,
              text: { text: "Okay experience." },
              authorAttribution: { displayName: "Low Rater" },
              relativePublishTimeDescription: "3 months ago",
            },
            {
              rating: 5,
              text: { text: "   " },
              authorAttribution: { displayName: "Empty Text" },
            },
            {
              rating: 5,
              text: { text: "Incredible coverup work, super clean studio." },
              authorAttribution: { displayName: "Maria Gonzalez" },
              relativePublishTimeDescription: "2 weeks ago",
            },
            {
              rating: 5,
              text: { text: "Bold color saturation and welcoming crew." },
              authorAttribution: { displayName: "Chris" },
              relativePublishTimeDescription: "1 month ago",
            },
            {
              rating: 4,
              text: { text: "Great walk-in consultation experience." },
              authorAttribution: { displayName: "Jordan Lee" },
            },
          ],
        }),
        { status: 200 }
      )
    );

    const result = await fetchStudioReviews();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0]!;
    expect(url).toBe("https://places.googleapis.com/v1/places/ChIJplace456");
    const headers = init?.headers as Record<string, string>;
    expect(headers["X-Goog-Api-Key"]).toBe("AIzaTestKey");
    expect(headers["X-Goog-FieldMask"]).toBe("rating,userRatingCount,reviews");

    expect(result.source).toBe("google");
    expect(result.rating).toBe(4.9);
    expect(result.userRatingCount).toBe(42);
    expect(result.reviewUrl).toBe(
      "https://search.google.com/local/writereview?placeid=ChIJplace456"
    );
    expect(result.reviews).toHaveLength(3);
    expect(result.reviews[0]).toMatchObject({
      name: "Maria Gonzalez",
      initials: "MG",
      rating: 5,
      location: "2 weeks ago",
      style: "Google Review",
      text: "Incredible coverup work, super clean studio.",
    });
    expect(result.reviews[1]?.initials).toBe("CH");
    expect(result.reviews[2]?.name).toBe("Jordan Lee");
    expect(result.reviews[2]?.location).toBeUndefined();

    // Explicit valid HTTPS NEXT_PUBLIC_GOOGLE_REVIEW_URL takes precedence over placeId URL
    process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL = "https://g.page/r/bleedingink/review";
    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          rating: 5,
          userRatingCount: 10,
          reviews: [
            {
              rating: 5,
              text: { text: "Love my piece!" },
              authorAttribution: { displayName: "Taylor M" },
            },
          ],
        }),
        { status: 200 }
      )
    );
    const overrideResult = await fetchStudioReviews();
    expect(overrideResult.reviewUrl).toBe("https://g.page/r/bleedingink/review");
  });

  it("falls back cleanly to demo reviews on HTTP 500, timeout, or empty reviews", async () => {
    process.env.GOOGLE_PLACES_API_KEY = "AIzaTestKey";
    process.env.GOOGLE_PLACE_ID = "ChIJplace789";

    const fetchSpy = vi.spyOn(globalThis, "fetch");

    // HTTP 500
    fetchSpy.mockResolvedValueOnce(new Response("server error", { status: 500 }));
    const err500 = await fetchStudioReviews();
    expect(err500.source).toBe("demo");
    expect(err500.reviews).toHaveLength(3);

    // Timeout / network error
    fetchSpy.mockRejectedValueOnce(new DOMException("Timed out", "TimeoutError"));
    const timedOut = await fetchStudioReviews();
    expect(timedOut.source).toBe("demo");
    expect(timedOut.reviews).toHaveLength(3);

    // Empty usable reviews array
    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          rating: 5,
          userRatingCount: 3,
          reviews: [{ rating: 5, text: { text: "   " } }],
        }),
        { status: 200 }
      )
    );
    const empty = await fetchStudioReviews();
    expect(empty.source).toBe("demo");
    expect(empty.reviews).toHaveLength(3);
  });

  it("uses valid HTTPS NEXT_PUBLIC_GOOGLE_REVIEW_URL and rejects insecure http:// URLs", async () => {
    // Valid HTTPS override works even in demo mode (no API key / placeId)
    process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL = "https://g.page/r/bleedingink/review";
    const httpsDemo = await fetchStudioReviews();
    expect(httpsDemo.source).toBe("demo");
    expect(httpsDemo.reviewUrl).toBe("https://g.page/r/bleedingink/review");

    // Insecure http:// URL is rejected (returns "" when no placeId fallback)
    process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL = "http://insecure.example/review";
    const httpNoPlace = await fetchStudioReviews();
    expect(httpNoPlace.reviewUrl).toBe("");

    // Insecure http:// URL is rejected and falls back cleanly to placeId URL
    process.env.GOOGLE_PLACE_ID = "ChIJfallbackPlace";
    const httpWithPlace = await fetchStudioReviews();
    expect(httpWithPlace.reviewUrl).toBe(
      "https://search.google.com/local/writereview?placeid=ChIJfallbackPlace"
    );
  });
});

describe("verifyTurnstileToken", () => {
  const origEnv = { ...process.env };

  beforeEach(() => {
    delete process.env.TURNSTILE_SECRET;
    delete process.env.TURNSTILE_HOSTNAMES;
  });

  afterEach(() => {
    process.env = { ...origEnv };
    vi.restoreAllMocks();
  });

  it("returns disabled mode with zero network calls when TURNSTILE_SECRET is unset", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const res = await verifyTurnstileToken({ token: "", expectedAction: "contact" });
    expect(res).toEqual({ ok: true, mode: "disabled" });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("accepts a valid token with matching action and approved hostname", async () => {
    process.env.TURNSTILE_SECRET = "0x4AAAAAAA_secret";
    process.env.TURNSTILE_HOSTNAMES = "bleedinginktattoo.com, www.bleedinginktattoo.com";

    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          success: true,
          action: "contact",
          hostname: "BleedingInkTattoo.com",
        }),
        { status: 200 }
      )
    );

    const res = await verifyTurnstileToken({
      token: "valid-token-abc",
      expectedAction: "contact",
      clientIp: "203.0.113.10",
    });
    expect(res).toEqual({ ok: true, mode: "verified" });
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0]!;
    expect(url).toBe("https://challenges.cloudflare.com/turnstile/v0/siteverify");
    expect(init?.method).toBe("POST");
    const body = String(init?.body);
    expect(body).toContain("secret=0x4AAAAAAA_secret");
    expect(body).toContain("response=valid-token-abc");
    expect(body).toContain("remoteip=203.0.113.10");
  });

  it("fails closed on missing hostnames, empty/oversized token, wrong action, unapproved host, and Siteverify errors", async () => {
    process.env.TURNSTILE_SECRET = "0x4AAAAAAA_secret";
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    // Empty TURNSTILE_HOSTNAMES
    const noHosts = await verifyTurnstileToken({ token: "valid", expectedAction: "contact" });
    expect(noHosts.ok).toBe(false);
    expect(noHosts.mode).toBe("rejected");
    expect(fetchSpy).not.toHaveBeenCalled();

    process.env.TURNSTILE_HOSTNAMES = "bleedinginktattoo.com";

    // Empty token
    const empty = await verifyTurnstileToken({ token: "   ", expectedAction: "contact" });
    expect(empty.ok).toBe(false);
    expect(empty.mode).toBe("rejected");
    expect(fetchSpy).not.toHaveBeenCalled();

    // Oversized token (>2048)
    const oversized = await verifyTurnstileToken({
      token: "a".repeat(2049),
      expectedAction: "contact",
    });
    expect(oversized.ok).toBe(false);
    expect(oversized.mode).toBe("rejected");
    expect(fetchSpy).not.toHaveBeenCalled();

    // Action replay mismatch ("contact" token replayed on "consultation")
    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          action: "contact",
          hostname: "bleedinginktattoo.com",
        }),
        { status: 200 }
      )
    );
    const wrongAction = await verifyTurnstileToken({
      token: "replayed-token",
      expectedAction: "consultation",
    });
    expect(wrongAction.ok).toBe(false);
    expect(wrongAction.mode).toBe("rejected");

    // Unapproved hostname ("localhost")
    fetchSpy.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          action: "contact",
          hostname: "localhost",
        }),
        { status: 200 }
      )
    );
    const badHost = await verifyTurnstileToken({
      token: "local-token",
      expectedAction: "contact",
    });
    expect(badHost.ok).toBe(false);
    expect(badHost.mode).toBe("rejected");

    // Siteverify HTTP 500
    fetchSpy.mockResolvedValueOnce(new Response("boom", { status: 500 }));
    const err500 = await verifyTurnstileToken({
      token: "token-500",
      expectedAction: "contact",
    });
    expect(err500.ok).toBe(false);
    expect(err500.mode).toBe("rejected");

    // Network error
    fetchSpy.mockRejectedValueOnce(new TypeError("fetch failed"));
    const netErr = await verifyTurnstileToken({
      token: "token-net",
      expectedAction: "contact",
    });
    expect(netErr.ok).toBe(false);
    expect(netErr.mode).toBe("rejected");
  });
});
