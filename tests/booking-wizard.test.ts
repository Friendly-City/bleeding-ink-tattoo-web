import { describe, expect, it } from "vitest";
import {
  ARTIST_OPTIONS,
  FIRST_TATTOO_OPTIONS,
  PLACEMENT_OPTIONS,
  SIZE_OPTIONS,
  parseBookSearchParams,
  validateStep1,
  validateStep3,
} from "@/lib/booking-wizard";

describe("booking-wizard option lists", () => {
  it("exposes expected size, placement, artist, and first-tattoo options", () => {
    expect(SIZE_OPTIONS.map((o) => o.value)).toEqual([
      "small",
      "medium",
      "large",
      "xl",
      "unsure",
    ]);
    expect(PLACEMENT_OPTIONS.map((o) => o.value)).toEqual([
      "forearm",
      "upper-arm",
      "shoulder",
      "back",
      "chest",
      "ribs",
      "leg",
      "wrist",
      "neck",
      "other",
    ]);
    expect(ARTIST_OPTIONS.map((o) => o.value)).toEqual([
      "no-preference",
      "isiah-jackson",
      "courtney-fetzer",
    ]);
    expect(FIRST_TATTOO_OPTIONS.map((o) => o.value)).toEqual([
      "no",
      "yes",
      "first-with-shop",
    ]);
  });
});

describe("validateStep1", () => {
  it("returns null when size, placement, and idea (>= 20 chars) are valid", () => {
    expect(
      validateStep1({
        size: "medium",
        placement: "forearm",
        idea: "Black and grey wolf portrait with pine trees wrapping the forearm.",
      })
    ).toBeNull();
  });

  it("requires a valid size option", () => {
    expect(
      validateStep1({
        size: "",
        placement: "forearm",
        idea: "Black and grey wolf portrait with pine trees wrapping the forearm.",
      })
    ).toMatch(/size/i);

    expect(
      validateStep1({
        size: "huge-invalid",
        placement: "forearm",
        idea: "Black and grey wolf portrait with pine trees wrapping the forearm.",
      })
    ).toMatch(/size/i);
  });

  it("requires a valid placement option", () => {
    expect(
      validateStep1({
        size: "medium",
        placement: "",
        idea: "Black and grey wolf portrait with pine trees wrapping the forearm.",
      })
    ).toMatch(/placement/i);

    expect(
      validateStep1({
        size: "medium",
        placement: "invalid-spot",
        idea: "Black and grey wolf portrait with pine trees wrapping the forearm.",
      })
    ).toMatch(/placement/i);
  });

  it("requires an idea of at least 20 trimmed characters", () => {
    expect(
      validateStep1({
        size: "medium",
        placement: "forearm",
        idea: "   short idea   ",
      })
    ).toMatch(/20/);

    expect(
      validateStep1({
        size: "medium",
        placement: "forearm",
        idea: "1234567890123456789",
      })
    ).toMatch(/20/);

    expect(
      validateStep1({
        size: "medium",
        placement: "forearm",
        idea: "12345678901234567890",
      })
    ).toBeNull();
  });
});

describe("validateStep3", () => {
  it("returns null when name, 10-digit phone, and email are valid", () => {
    expect(
      validateStep3({
        name: "Alex Smith",
        phone: "(814) 555-0199",
        email: "alex@example.com",
      })
    ).toBeNull();
  });

  it("requires a name with at least 2 characters", () => {
    expect(
      validateStep3({
        name: "A",
        phone: "8145550199",
        email: "alex@example.com",
      })
    ).toMatch(/name/i);

    expect(
      validateStep3({
        name: "   ",
        phone: "8145550199",
        email: "alex@example.com",
      })
    ).toMatch(/name/i);
  });

  it("requires a valid 10-digit phone number", () => {
    expect(
      validateStep3({
        name: "Alex Smith",
        phone: "555-0199",
        email: "alex@example.com",
      })
    ).toMatch(/phone|10-digit/i);

    expect(
      validateStep3({
        name: "Alex Smith",
        phone: "",
        email: "alex@example.com",
      })
    ).toMatch(/phone|10-digit/i);
  });

  it("requires a valid email address", () => {
    expect(
      validateStep3({
        name: "Alex Smith",
        phone: "8145550199",
        email: "not-an-email",
      })
    ).toMatch(/email/i);

    expect(
      validateStep3({
        name: "Alex Smith",
        phone: "8145550199",
        email: "",
      })
    ).toMatch(/email/i);
  });
});

describe("parseBookSearchParams", () => {
  it("parses coverups service, valid artist, style, and ref into prefill fields", () => {
    const parsed = parseBookSearchParams(
      "?service=coverups&artist=isiah-jackson&style=Color&ref=Joker"
    );

    expect(parsed.service).toBe("coverups");
    expect(parsed.artist).toBe("isiah-jackson");
    expect(parsed.style).toBe("Color");
    expect(parsed.ref).toBe("Joker");
    expect(parsed.isCoverup).toBe(true);
    expect(parsed.seedIdea).toContain("Joker");
    expect(parsed.seedIdea.length).toBeGreaterThan(0);
    expect(parsed.refLabel).toContain("Joker");
    expect(parsed.refLabel).toContain("Color");
  });

  it("ignores invalid artist slugs cleanly and handles empty query strings", () => {
    const badArtist = parseBookSearchParams(
      "?artist=unknown-artist&style=Coverup"
    );
    expect(badArtist.artist).toBe("");
    expect(badArtist.isCoverup).toBe(true);

    const coverupServiceOnly = parseBookSearchParams("?service=coverups");
    expect(coverupServiceOnly.isCoverup).toBe(true);
    expect(coverupServiceOnly.seedIdea.length).toBeGreaterThan(0);
    expect(coverupServiceOnly.refLabel).toBe("");

    const empty = parseBookSearchParams("");
    expect(empty).toEqual({
      artist: "",
      style: "",
      service: "",
      ref: "",
      isCoverup: false,
      seedIdea: "",
      refLabel: "",
    });
  });
});
