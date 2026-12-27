/**
 * Book a session — /book.
 *
 * Hybrid booking flow: free custom consultation form (with pre-fill, localStorage
 * drafts, and reference/coverup photo uploads) + env-gated GlossGenius direct
 * booking tab once NEXT_PUBLIC_GLOSSGENIUS_URL is configured.
 */

import { Suspense } from "react";
import { buildMetadata } from "@/lib/metadata";
import Hero from "@/components/Hero";
import Breadcrumbs from "@/components/Breadcrumbs";
import GlossGeniusEmbed from "@/components/GlossGeniusEmbed";
import ConsultationForm from "./ConsultationForm";
import {
  BONE_WHITE,
  BLEED_RED,
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  INK_BLACK,
  POLICIES,
  SHOP,
} from "@/lib/constants";
import { formatUSD, telLink } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Book a Session",
  description: `Book a free consultation or tattoo session at Bleeding Ink in Johnstown, PA. Tell us your idea, attach reference or coverup photos, and pick your artist. We respond within ${POLICIES.responseSla}.`,
  path: "/book",
  image: "/og/book.png",
  keywords: [
    "book tattoo johnstown pa",
    "tattoo consultation johnstown",
    "tattoo appointment johnstown",
  ],
  robots: { index: true, follow: true },
});

export default function BookPage() {
  const glossGeniusUrl = process.env.NEXT_PUBLIC_GLOSSGENIUS_URL;

  return (
    <>
      <Hero
        variant="compact"
        eyebrow="Book"
        headline="BOOK A SESSION"
        tagline="Free consultation first. We'll go over your idea, sizing, placement, and schedule — no commitment required to chat."
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Book a Session", href: "/book" },
        ]}
      />

      <section style={{ padding: "48px 20px 80px", background: INK_BLACK }}>
        <div
          className="book-grid"
          style={{
            maxWidth: 1080,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 32,
          }}
        >
          {/* Left: hybrid GlossGenius / consultation form */}
          <div>
            <h2
              className="book-form-h2"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 28,
                margin: 0,
                marginBottom: 8,
                color: BONE_WHITE,
                textTransform: "uppercase",
                letterSpacing: "-0.01em",
              }}
            >
              Tell us about your idea
            </h2>
            <p
              className="book-form-p"
              style={{
                fontSize: 15,
                lineHeight: 1.6,
                color: BONE_WHITE,
                opacity: 0.78,
                margin: 0,
                marginBottom: 24,
              }}
            >
              The more detail — style, size, placement, reference or coverup photos — the faster we can give you an accurate reply.
            </p>
            <GlossGeniusEmbed bookingUrl={glossGeniusUrl}>
              <Suspense
                fallback={
                  <p style={{ color: BONE_WHITE, opacity: 0.75, padding: "24px 0" }}>
                    Loading consultation form…
                  </p>
                }
              >
                <ConsultationForm />
              </Suspense>
            </GlossGeniusEmbed>
          </div>

          {/* Right: what to expect + deposit info */}
          <aside className="book-sidebar" style={{ alignSelf: "flex-start" }}>
            <div
              style={{
                background: "rgba(245, 241, 232, 0.05)",
                border: "1px solid rgba(245, 241, 232, 0.16)",
                padding: "24px",
                borderRadius: 2,
                marginBottom: 24,
              }}
            >
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 22,
                  margin: 0,
                  marginBottom: 16,
                  color: BONE_WHITE,
                  textTransform: "uppercase",
                  letterSpacing: "-0.01em",
                }}
              >
                What happens next
              </h2>
              <ol style={{ margin: 0, padding: 0, listStyle: "none" }}>
                {[
                  `We'll reply within ${POLICIES.responseSla} with questions or a time to chat.`,
                  "Free consultation (in-person or by phone) to nail down the design and final quote.",
                  `Once you're ready, a ${formatUSD(DEPOSIT_MIN)} ${DEPOSIT_POLICY} deposit locks your appointment.`,
                  "Show up with valid photo ID (18+), get tattooed, and leave with a piece you'll love.",
                ].map((step, i) => (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      gap: 14,
                      marginBottom: i === 3 ? 0 : 14,
                      color: BONE_WHITE,
                      fontSize: 14,
                      lineHeight: 1.55,
                      opacity: 0.88,
                    }}
                  >
                    <span
                      style={{
                        flexShrink: 0,
                        width: 28,
                        height: 28,
                        background: BLEED_RED,
                        color: BONE_WHITE,
                        borderRadius: 14,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                        fontSize: 13,
                      }}
                    >
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div
              style={{
                background: BLEED_RED,
                color: BONE_WHITE,
                padding: "20px 24px",
                borderRadius: 2,
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 19,
                  margin: 0,
                  marginBottom: 8,
                  textTransform: "uppercase",
                  letterSpacing: "0.02em",
                }}
              >
                Deposit: {formatUSD(DEPOSIT_MIN)} {DEPOSIT_POLICY}
              </h3>
              <p style={{ fontSize: 13, lineHeight: 1.55, margin: 0, opacity: 0.95 }}>
                Applies toward the final cost of your tattoo. Reschedule once for free with {POLICIES.rescheduleNoticeHours}+ hours notice; late cancellations or no-shows forfeit the deposit.
              </p>
            </div>

            <div
              style={{
                marginTop: 24,
                padding: "20px 0",
                borderTop: "1px solid rgba(245, 241, 232, 0.16)",
                color: BONE_WHITE,
                fontSize: 14,
                lineHeight: 1.6,
                opacity: 0.82,
              }}
            >
              <p style={{ margin: 0, marginBottom: 8 }}>
                <strong style={{ opacity: 1 }}>Walk-ins always welcome</strong> for small pieces and consultations during shop hours.
              </p>
              <p style={{ margin: 0 }}>
                Prefer to call? Reach us at{" "}
                <a href={telLink()} style={{ color: BONE_WHITE, fontWeight: 700 }}>
                  {SHOP.phone.display}
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
        <style>{`
          @media (min-width: 900px) {
            .book-grid {
              grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr) !important;
              gap: 48px !important;
            }
            .book-sidebar {
              position: sticky;
              top: 92px;
            }
          }
        `}</style>
      </section>
    </>
  );
}
