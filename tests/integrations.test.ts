import { describe, expect, it } from "vitest";
import { isValidGiftCardUrl } from "@/lib/gift-cards";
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
