"use client";

/**
 * ContactForm — client component for /contact.
 * Uses the server action submitContact() defined in ./actions.ts.
 */

import { useState, useTransition } from "react";
import { submitContact } from "./actions";
import TurnstileField from "@/components/TurnstileField";
import { BLEED_RED, BLEED_RED_BRIGHT, BONE_WHITE, INK_BLACK, POLICIES } from "@/lib/constants";

const SUBJECTS = [
  "General inquiry",
  "Custom tattoo consultation",
  "Coverup consultation",
  "Walk-in question",
  "Other",
];

export default function ContactForm() {
  const [pending, startTransition] = useTransition();
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [result, setResult] = useState<{
    ok: boolean;
    error?: string;
    preview?: Record<string, string>;
  } | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    startTransition(async () => {
      try {
        const res = await submitContact(formData);
        setResult(res);
        if (res.ok) {
          form.reset();
        }
      } finally {
        setTurnstileReset((n) => n + 1);
      }
    });
  }

  if (result?.ok) {
    return (
      <div
        style={{
          padding: 32,
          background: BONE_WHITE,
          color: INK_BLACK,
          border: `2px solid ${BLEED_RED}`,
        }}
        role="status"
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <span
            style={{
              flexShrink: 0,
              width: 32,
              height: 32,
              background: BLEED_RED,
              color: BONE_WHITE,
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 18,
            }}
            aria-hidden="true"
          >
            ✓
          </span>
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 26,
              textTransform: "uppercase",
              margin: 0,
              letterSpacing: "-0.01em",
            }}
          >
            Message received
          </h3>
        </div>
        <p style={{ margin: "0 0 16px", opacity: 0.85, fontSize: 15, lineHeight: 1.6 }}>
          We&rsquo;ll respond within <strong>{POLICIES.responseSla}</strong>. For anything urgent, give us a call during shop hours.
        </p>

        {result.preview && (
          <details
            style={{
              marginTop: 16,
              paddingTop: 16,
              borderTop: "1px solid rgba(10, 10, 10, 0.1)",
            }}
          >
            <summary
              style={{
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: 8,
              }}
            >
              Your submission
            </summary>
            <dl style={{ margin: 0, fontSize: 13 }}>
              {Object.entries(result.preview).map(([k, v]) => (
                <div key={k} style={{ marginBottom: 6 }}>
                  <dt style={{ display: "inline", fontWeight: 700, textTransform: "capitalize", marginRight: 6 }}>
                    {k}:
                  </dt>
                  <dd style={{ display: "inline", margin: 0, opacity: 0.85 }}>{v}</dd>
                </div>
              ))}
            </dl>
          </details>
        )}

        <button
          type="button"
          onClick={() => setResult(null)}
          style={{
            marginTop: 20,
            background: "transparent",
            color: BLEED_RED,
            border: `2px solid ${BLEED_RED}`,
            padding: "8px 18px",
            fontSize: 13,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            cursor: "pointer",
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Hidden anti-spam honeypot */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          width: 1,
          height: 1,
          overflow: "hidden",
        }}
      >
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="name" style={{ display: "block", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
          Your name <span style={{ color: BLEED_RED_BRIGHT }} aria-hidden="true">*</span>
        </label>
        <input id="name" name="name" type="text" required autoComplete="name" className="form-input" />
      </div>

      <div className="form-row-2">
        <div>
          <label htmlFor="email" style={{ display: "block", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
            Email <span style={{ color: BLEED_RED_BRIGHT }} aria-hidden="true">*</span>
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className="form-input" />
        </div>
        <div>
          <label htmlFor="phone" style={{ display: "block", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
            Phone (optional)
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className="form-input" />
        </div>
      </div>

      <div>
        <label htmlFor="subject" style={{ display: "block", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
          What can we help with?
        </label>
        <select id="subject" name="subject" className="form-input" defaultValue="General inquiry">
          {SUBJECTS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" style={{ display: "block", fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
          Tell us about your idea <span style={{ color: BLEED_RED_BRIGHT }} aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={4000}
          rows={6}
          className="form-input"
          placeholder="Style, size, placement, references — anything that helps us picture what you have in mind."
        />
      </div>

      {result?.error && (
        <div
          role="alert"
          style={{
            padding: 14,
            background: "rgba(230, 57, 70, 0.16)",
            border: `2px solid ${BLEED_RED_BRIGHT}`,
            color: BONE_WHITE,
            fontSize: 14,
          }}
        >
          {result.error}
        </div>
      )}

      <TurnstileField action="contact" resetNonce={turnstileReset} />

      <button
        type="submit"
        disabled={pending}
        className="btn-primary"
        style={{ fontSize: 16, padding: "16px 32px", cursor: pending ? "wait" : "pointer", opacity: pending ? 0.7 : 1 }}
      >
        {pending ? "Sending..." : "Send Message"}
      </button>

      <p style={{ fontSize: 13, opacity: 0.72, margin: 0 }}>
        We respond within {POLICIES.responseSla}. Your info stays with us — we never share or sell it.
      </p>
    </form>
  );
}
