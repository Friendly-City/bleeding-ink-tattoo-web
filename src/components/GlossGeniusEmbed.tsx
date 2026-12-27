"use client";

/**
 * GlossGeniusEmbed — hybrid booking mode switcher for /book.
 *
 * When NEXT_PUBLIC_GLOSSGENIUS_URL is configured with a valid https://*.glossgenius.com
 * booking URL, renders a 2-tab switcher allowing clients to either submit the free
 * custom consultation form OR book directly & pay their $65 deposit via GlossGenius.
 * When unconfigured, renders children (ConsultationForm) directly with zero clutter.
 */

import { useState, type ReactNode } from "react";
import { BLEED_RED, BONE_WHITE, DEPOSIT_MIN, INK_BLACK } from "@/lib/constants";
import { formatUSD } from "@/lib/utils";

interface GlossGeniusEmbedProps {
  bookingUrl?: string;
  children: ReactNode;
}

export function isValidGlossGeniusUrl(raw: string | undefined): raw is string {
  if (!raw) return false;
  try {
    const parsed = new URL(raw);
    return (
      parsed.protocol === "https:" &&
      (parsed.hostname === "glossgenius.com" || parsed.hostname.endsWith(".glossgenius.com")) &&
      !parsed.pathname.includes("your-studio-slug")
    );
  } catch {
    return false;
  }
}

export default function GlossGeniusEmbed({ bookingUrl, children }: GlossGeniusEmbedProps) {
  const [tab, setTab] = useState<"consult" | "direct">("consult");

  if (!isValidGlossGeniusUrl(bookingUrl)) {
    return <>{children}</>;
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Booking options"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 8,
          marginBottom: 24,
        }}
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "consult"}
          onClick={() => setTab("consult")}
          style={{
            padding: "12px 16px",
            background: tab === "consult" ? BLEED_RED : "rgba(245, 241, 232, 0.05)",
            color: BONE_WHITE,
            border: `2px solid ${tab === "consult" ? BLEED_RED : "rgba(245, 241, 232, 0.25)"}`,
            fontSize: 13,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.04em",
            cursor: "pointer",
          }}
        >
          Free Custom Consultation
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "direct"}
          onClick={() => setTab("direct")}
          style={{
            padding: "12px 16px",
            background: tab === "direct" ? BLEED_RED : "rgba(245, 241, 232, 0.05)",
            color: BONE_WHITE,
            border: `2px solid ${tab === "direct" ? BLEED_RED : "rgba(245, 241, 232, 0.25)"}`,
            fontSize: 13,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.04em",
            cursor: "pointer",
          }}
        >
          Book Slot &amp; {formatUSD(DEPOSIT_MIN)} Deposit
        </button>
      </div>

      {tab === "consult" ? (
        children
      ) : (
        <div
          style={{
            background: "rgba(245, 241, 232, 0.04)",
            border: "1px solid rgba(245, 241, 232, 0.16)",
            padding: 16,
          }}
        >
          <iframe
            src={bookingUrl}
            title="Bleeding Ink Online Booking (GlossGenius)"
            width="100%"
            height="680"
            style={{ border: 0, display: "block", background: BONE_WHITE }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div style={{ marginTop: 14, textAlign: "center" }}>
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ fontSize: 13, padding: "12px 20px", color: BONE_WHITE, background: BLEED_RED }}
            >
              Open GlossGenius in New Tab ↗
            </a>
            <p style={{ fontSize: 12, opacity: 0.72, margin: "10px 0 0", color: BONE_WHITE, background: INK_BLACK }}>
              Having trouble with the embedded calendar on mobile? Use the button above to open directly.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
