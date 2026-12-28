"use client";

/**
 * GlossGeniusEmbed - hybrid booking mode switcher for /book.
 *
 * When NEXT_PUBLIC_GLOSSGENIUS_URL is configured with a valid https://*.glossgenius.com
 * booking URL, renders a segmented pill switcher allowing clients to either submit
 * the free custom consultation wizard OR book directly & pay their deposit via GlossGenius.
 * When unconfigured, renders children (ConsultationForm) directly with zero clutter.
 */

import { useState, type ReactNode } from "react";
import { ArrowUpRight, CalendarCheck, ChatCircleText } from "@phosphor-icons/react";
import { DEPOSIT_MIN } from "@/lib/constants";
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
        className="mb-6 grid grid-cols-1 gap-2 rounded-2xl border border-white/20 bg-canvas p-1.5 sm:grid-cols-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "consult"}
          onClick={() => setTab("consult")}
          className={`flex items-center justify-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold transition-colors cursor-pointer ${
            tab === "consult"
              ? "border-accent bg-accent text-white"
              : "border-white/40 bg-surface-raised/60 text-ink-secondary hover:border-white/60 hover:text-ink-primary"
          }`}
        >
          <ChatCircleText size={18} weight="regular" aria-hidden="true" />
          <span>Free Custom Consultation</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === "direct"}
          onClick={() => setTab("direct")}
          className={`flex items-center justify-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold transition-colors cursor-pointer ${
            tab === "direct"
              ? "border-accent bg-accent text-white"
              : "border-white/40 bg-surface-raised/60 text-ink-secondary hover:border-white/60 hover:text-ink-primary"
          }`}
        >
          <CalendarCheck size={18} weight="regular" aria-hidden="true" />
          <span>Book Slot &amp; {formatUSD(DEPOSIT_MIN)} Deposit</span>
        </button>
      </div>

      {tab === "consult" ? (
        children
      ) : (
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-surface-raised p-4 sm:p-5">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-white">
            <iframe
              src={bookingUrl}
              title="Bleeding Ink Online Booking (GlossGenius)"
              width="100%"
              height="680"
              className="block w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="mt-4 flex flex-col items-center gap-2 text-center">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs sm:text-sm"
            >
              <span>Open GlossGenius in New Tab</span>
              <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
            </a>
            <p className="m-0 text-xs text-ink-muted">
              Having trouble with the embedded calendar on mobile? Open it directly in a new tab.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
