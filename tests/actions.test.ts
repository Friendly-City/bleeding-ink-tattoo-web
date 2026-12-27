import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { submitConsultation } from "@/app/book/actions";
import { submitContact } from "@/app/contact/actions";
import { escapeHtml } from "@/lib/email";

function toFormData(entries: Record<string, string>): FormData {
  const fd = new FormData();
  for (const [k, v] of Object.entries(entries)) {
    fd.set(k, v);
  }
  return fd;
}

describe("escapeHtml", () => {
  it("escapes HTML special characters", () => {
    expect(escapeHtml(`<script>alert("x'&")</script>`)).toBe(
      "&lt;script&gt;alert(&quot;x&#039;&amp;&quot;)&lt;/script&gt;"
    );
  });
});

describe("submitConsultation (/book)", () => {
  const origEnv = { ...process.env };

  beforeEach(() => {
    delete process.env.RESEND_API_KEY;
    delete process.env.RESEND_TO_EMAIL;
    delete process.env.CONTACT_TO_EMAIL;
    delete process.env.TURNSTILE_SECRET;
    delete process.env.TURNSTILE_HOSTNAMES;
  });

  afterEach(() => {
    process.env = { ...origEnv };
    vi.restoreAllMocks();
  });

  it("rejects missing size or placement even when name/email/phone/idea are valid", async () => {
    const res = await submitConsultation(
      toFormData({
        name: "Alex Smith",
        email: "alex@example.com",
        phone: "8145550199",
        idea: "Looking for a black and grey forearm wolf tattoo with subtle smoke shading.",
        size: "",
        placement: "forearm",
      })
    );
    expect(res.ok).toBe(false);
    expect(res.error).toMatch(/size/i);

    const res2 = await submitConsultation(
      toFormData({
        name: "Alex Smith",
        email: "alex@example.com",
        phone: "8145550199",
        idea: "Looking for a black and grey forearm wolf tattoo with subtle smoke shading.",
        size: "medium",
        placement: "",
      })
    );
    expect(res2.ok).toBe(false);
    expect(res2.error).toMatch(/placement/i);
  });

  it("silently traps honeypot bots without calling fetch", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.RESEND_TO_EMAIL = "shop@example.com";

    const res = await submitConsultation(
      toFormData({
        website: "https://spam.example",
        name: "Bot",
        email: "bot@spam.example",
        phone: "123",
        idea: "hi",
      })
    );
    expect(res.ok).toBe(true);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("delivers consultation email via Resend REST API when configured", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.RESEND_TO_EMAIL = "shop@example.com";
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ id: "email_123" }), { status: 200 }));

    const res = await submitConsultation(
      toFormData({
        name: "Alex <Smith>",
        email: "alex@example.com",
        phone: "(814) 555-0199",
        instagram: "@alexink",
        idea: "Black and grey forearm wolf with moon & pine trees around the wrist.",
        size: "medium",
        placement: "forearm",
        dates: "Next month",
        artist: "isiah-jackson",
        firstTattoo: "no",
      })
    );

    expect(res.ok).toBe(true);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0]!;
    expect(url).toBe("https://api.resend.com/emails");
    const body = JSON.parse(String(init?.body));
    expect(body.to).toBe("shop@example.com");
    expect(body.reply_to).toBe("alex@example.com");
    expect(body.html).toContain("Alex &lt;Smith&gt;");
    expect(body.html).toContain("$65 non-refundable");
  });

  it("returns ok in demo mode without throwing or logging client PII", async () => {
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});
    const res = await submitConsultation(
      toFormData({
        name: "Secret Client Name",
        email: "secret-email@example.com",
        phone: "8145550199",
        idea: "Interested in a coverup on my upper arm over an older faded tribal piece.",
        size: "large",
        placement: "upper-arm",
      })
    );
    expect(res.ok).toBe(true);
    const logged = JSON.stringify(infoSpy.mock.calls);
    expect(logged).not.toContain("Secret Client Name");
    expect(logged).not.toContain("secret-email@example.com");
  });

  it("attaches valid reference/coverup images as base64 to Resend and rejects bad types", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.RESEND_TO_EMAIL = "shop@example.com";
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ id: "email_att" }), { status: 200 }));

    const fd = toFormData({
      name: "Sam Coverup",
      email: "sam@example.com",
      phone: "8145550123",
      idea: "Looking to cover an older faded band around my forearm with dark roses.",
      size: "medium",
      placement: "forearm",
      isCoverup: "yes",
      referencePiece: "Crimson Roses & Heart Vine · Color",
    });
    fd.append("references", new File([new Uint8Array([0xff, 0xd8, 0xff])], "old tattoo!.jpg", { type: "image/jpeg" }));

    const okRes = await submitConsultation(fd);
    expect(okRes.ok).toBe(true);
    const [, init] = fetchSpy.mock.calls[0]!;
    const body = JSON.parse(String(init?.body));
    expect(body.subject).toContain("Coverup Consultation");
    expect(body.html).toContain("Crimson Roses &amp; Heart Vine");
    expect(body.attachments).toHaveLength(1);
    expect(body.attachments[0].filename).toBe("old-tattoo.jpg");
    expect(body.attachments[0].content).toBe("/9j/");

    const badFd = toFormData({
      name: "Sam Coverup",
      email: "sam@example.com",
      phone: "8145550123",
      idea: "Looking to cover an older faded band around my forearm with dark roses.",
      size: "medium",
      placement: "forearm",
    });
    badFd.append("references", new File(["not an image"], "malware.exe", { type: "application/octet-stream" }));
    const badRes = await submitConsultation(badFd);
    expect(badRes.ok).toBe(false);
    expect(badRes.error).toMatch(/JPG, PNG, or WebP/i);
  });
});

describe("submitContact (/contact)", () => {
  const origEnv = { ...process.env };

  beforeEach(() => {
    delete process.env.RESEND_API_KEY;
    delete process.env.RESEND_TO_EMAIL;
    delete process.env.CONTACT_TO_EMAIL;
    delete process.env.TURNSTILE_SECRET;
    delete process.env.TURNSTILE_HOSTNAMES;
  });

  afterEach(() => {
    process.env = { ...origEnv };
    vi.restoreAllMocks();
  });

  it("validates short message and bad email", async () => {
    const badEmail = await submitContact(
      toFormData({ name: "Alex", email: "not-an-email", message: "Hello there friends" })
    );
    expect(badEmail.ok).toBe(false);

    const shortMsg = await submitContact(
      toFormData({ name: "Alex", email: "alex@example.com", message: "short" })
    );
    expect(shortMsg.ok).toBe(false);
  });

  it("delivers contact email via Resend REST API when configured", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.RESEND_TO_EMAIL = "shop@example.com";
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ id: "email_456" }), { status: 200 }));

    const res = await submitContact(
      toFormData({
        name: "Jordan Lee",
        email: "jordan@example.com",
        subject: "Coverup consultation",
        message: "Hi, I have an old forearm tattoo I would love to cover with a floral piece.",
      })
    );

    expect(res.ok).toBe(true);
    expect(res.preview?.name).toBe("Jordan Lee");
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it("enforces Turnstile verification before sending email when TURNSTILE_SECRET is set", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.RESEND_TO_EMAIL = "shop@example.com";
    process.env.TURNSTILE_SECRET = "0x4AAAAAAA_secret";
    process.env.TURNSTILE_HOSTNAMES = "bleedinginktattoo.com";

    const fetchSpy = vi.spyOn(globalThis, "fetch");

    // Missing token blocks before Resend call
    const blocked = await submitContact(
      toFormData({
        name: "Jordan Lee",
        email: "jordan@example.com",
        message: "Hi, I have an old forearm tattoo I would love to cover with a floral piece.",
      })
    );
    expect(blocked.ok).toBe(false);
    expect(fetchSpy).not.toHaveBeenCalled();

    // Valid Turnstile token allows contact email through
    fetchSpy
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            success: true,
            action: "contact",
            hostname: "bleedinginktattoo.com",
          }),
          { status: 200 }
        )
      )
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: "email_ok" }), { status: 200 }));

    const allowed = await submitContact(
      toFormData({
        name: "Jordan Lee",
        email: "jordan@example.com",
        message: "Hi, I have an old forearm tattoo I would love to cover with a floral piece.",
        "cf-turnstile-response": "good-contact-token",
      })
    );
    expect(allowed.ok).toBe(true);
    expect(fetchSpy).toHaveBeenCalledTimes(2);
    expect(fetchSpy.mock.calls[0]?.[0]).toBe(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify"
    );
    expect(fetchSpy.mock.calls[1]?.[0]).toBe("https://api.resend.com/emails");
  });
});

describe("submitConsultation Turnstile enforcement", () => {
  const origEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...origEnv };
    vi.restoreAllMocks();
  });

  it("rejects consultation submissions when Turnstile fails or replays contact action", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.RESEND_TO_EMAIL = "shop@example.com";
    process.env.TURNSTILE_SECRET = "0x4AAAAAAA_secret";
    process.env.TURNSTILE_HOSTNAMES = "bleedinginktattoo.com";

    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          success: true,
          action: "contact",
          hostname: "bleedinginktattoo.com",
        }),
        { status: 200 }
      )
    );

    const res = await submitConsultation(
      toFormData({
        name: "Alex Smith",
        email: "alex@example.com",
        phone: "8145550199",
        idea: "Black and grey forearm wolf with moon & pine trees around the wrist.",
        size: "medium",
        placement: "forearm",
        "cf-turnstile-response": "replayed-contact-token",
      })
    );
    expect(res.ok).toBe(false);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(fetchSpy.mock.calls[0]?.[0]).toBe(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify"
    );
  });
});
