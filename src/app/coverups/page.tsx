/**
 * Coverups — /coverups local-SEO landing page & interactive readiness checker.
 *
 * Showcases Isiah Jackson's verified coverup pieces via PortfolioCard
 * (WebP via OptimizedPhoto), interactive CoverupReadinessChecker handing off
 * to /book?service=coverups, 4-pillar process, and coverup-specific FAQPage JSON-LD.
 */

import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import Hero from "@/components/Hero";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import PortfolioCard from "@/components/PortfolioCard";
import CoverupReadinessChecker from "@/components/CoverupReadinessChecker";
import { PORTFOLIO } from "@/data/portfolio";
import { getService } from "@/data/services";
import {
  BLEED_RED,
  BLEED_RED_BRIGHT,
  BONE_WHITE,
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  GOLD,
  INK_BLACK,
  POLICIES,
  SHOP,
  SITE_URL,
} from "@/lib/constants";
import { formatUSD, telLink } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Coverup Tattoos in Johnstown, PA",
  description: `Custom tattoo coverups and reworks inside ${SHOP.address.mall}, ${SHOP.address.city}, ${SHOP.address.state}. Free consultation, honest laser-lightening advice, and ${formatUSD(DEPOSIT_MIN)} ${DEPOSIT_POLICY} deposit when you book.`,
  path: "/coverups",
  image: "/og/services.png",
  keywords: [
    "coverup tattoo johnstown pa",
    "tattoo coverup specialist johnstown",
    "cover up old tattoo cambria county",
    "tattoo rework johnstown galleria",
    "coverup consultation johnstown pa",
    "bleeding ink coverups",
  ],
});

const COVERUP_PILLARS = [
  {
    step: "01",
    title: "Scale 2–3×",
    body: "Clean coverups need room to breathe. Expanding two to three times wider than the old piece lets fresh focal points and open contrast pull attention away from the ink underneath.",
  },
  {
    step: "02",
    title: "Tone & Density",
    body: "Solid black ink cannot be erased with pale or skin-tone pigment. Rich blacks, deep crimsons, cool blues, or heavy greywash shadow packing are what actually conceal old lines.",
  },
  {
    step: "03",
    title: "Flow With Old Lines",
    body: "Instead of fighting every existing line head-on, we anchor heavy textures, petals, feathers, shadows, or architectural detail directly into the contours you already have.",
  },
  {
    step: "04",
    title: "Honest Laser Call",
    body: "If your old tattoo is too solid or scarred to cover cleanly today, we'll say so straight up. One to three laser-lightening sessions often unlock far better designs than forcing dark ink.",
  },
] as const;

const COVERUP_SERVICE = getService("coverups");
const COVERUP_PRICE_TEXT = COVERUP_SERVICE?.startingPrice
  ? `Coverups start at ${COVERUP_SERVICE.startingPrice.replace(/^From\s+/i, "")} for smaller reworks`
  : "Coverups are quoted individually for smaller or larger reworks";
const TUE_HOURS = SHOP.hours.find((h) => h.day === "Tuesday")?.hours ?? "11:00 AM – 7:00 PM";

const COVERUP_FAQS = [
  {
    question: "How do I start a coverup consultation?",
    answer: `Use our booking form with the coverup option checked, upload a straight-on daylight photo of your existing tattoo, or walk into ${SHOP.address.mall} during shop hours (Tue–Sat, ${TUE_HOURS}). Consultations are free and we reply within ${POLICIES.responseSla}.`,
  },
  {
    question: "How much does a coverup tattoo cost?",
    answer: `${COVERUP_PRICE_TEXT}, with final quotes always given in person at your free consultation based on size, darkness, and detail. Once you lock in a date, the deposit is ${formatUSD(DEPOSIT_MIN)} (${DEPOSIT_POLICY}) and applies directly toward your final tattoo price.`,
  },
  {
    question: "Can you cover solid black ink without laser removal?",
    answer:
      "Sometimes — especially if you're open to going 2–3× larger with heavy black-and-grey realism or dark saturated color. If you want to stay small or choose a lighter design, 1–3 laser lightening sessions usually give a much cleaner result. We'll give you an honest answer free before any ink goes down.",
  },
  {
    question: "What photo should I send for my coverup consult?",
    answer:
      "Take a crisp, straight-on photo in natural daylight with no flash or filters. Step back slightly so we can see the surrounding skin too — that helps us plan flow, scale, and placement before you even sit in the chair.",
  },
  {
    question: "Are there age, ID, or reschedule rules for coverups?",
    answer: `Yes — ${POLICIES.minAge}. Valid government-issued photo ID is required at every session. If you need to move a booked coverup appointment, give us at least ${POLICIES.rescheduleNoticeHours} hours notice and we'll transfer your ${formatUSD(DEPOSIT_MIN)} deposit one time.`,
  },
] as const;

const coverupFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/coverups#faq`,
  mainEntity: COVERUP_FAQS.map((f, i) => ({
    "@type": "Question",
    "@id": `${SITE_URL}/coverups#q${i + 1}`,
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer,
    },
  })),
};

export default function CoverupsPage() {
  const coverupPieces = PORTFOLIO.filter((piece) => piece.style === "Coverup");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(coverupFaqJsonLd) }}
      />

      <Hero
        variant="compact"
        eyebrow="Johnstown, PA · Specialty"
        headline="Coverup Tattoos"
        tagline="Honest planning, heavy contrast, and fresh work that hides old ink for good."
        primaryCta={{ href: "/book?service=coverups", label: "Book Free Coverup Consult" }}
        secondaryCta={{ href: "#readiness-checker", label: "Check Readiness" }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Coverups", href: "/coverups" },
        ]}
      />

      {/* Verified Isiah coverup gallery */}
      <section style={{ padding: "48px 24px 72px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <SectionHeading
            surface="dark"
            eyebrow="Verified Work"
            heading="Real coverups by Isiah Jackson"
            body={`Recent coverup and rework pieces tattooed right here at ${SHOP.address.mall} in ${SHOP.address.city}, ${SHOP.address.state}.`}
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(290px, 100%), 1fr))",
              gap: 24,
              maxWidth: 920,
            }}
          >
            {coverupPieces.map((piece) => (
              <PortfolioCard key={piece.id} piece={piece} />
            ))}
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 24,
              marginTop: 28,
              fontSize: 13,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            <Link href="/portfolio" style={{ color: BLEED_RED_BRIGHT, textDecoration: "none" }}>
              Explore full portfolio →
            </Link>
            <Link href="/artists/isiah-jackson" style={{ color: GOLD, textDecoration: "none" }}>
              Meet Isiah Jackson →
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive readiness checker */}
      <section
        id="readiness-checker"
        style={{
          background: BONE_WHITE,
          color: INK_BLACK,
          padding: "72px 24px",
          scrollMarginTop: 80,
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <SectionHeading
            surface="light"
            eyebrow="Quick Self-Check"
            heading="Is your tattoo ready for a coverup?"
            body="Answer four quick questions for an honest gut check on scale, density, and laser options — then send your photo straight to our consultation form."
          />
          <CoverupReadinessChecker />
        </div>
      </section>

      {/* 4-pillar realistic coverup process */}
      <section style={{ padding: "72px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <SectionHeading
            surface="dark"
            eyebrow="How Coverups Work"
            heading="4 rules for a clean coverup"
            body="Great coverups aren't stickers slapped over old ink. These four fundamentals decide whether a piece disappears cleanly and still looks sharp years later."
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: 24,
            }}
          >
            {COVERUP_PILLARS.map((pillar) => (
              <div
                key={pillar.step}
                style={{
                  padding: 28,
                  border: "1px solid rgba(245, 241, 232, 0.16)",
                  background: "rgba(245, 241, 232, 0.03)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 36,
                    lineHeight: 1,
                    color: GOLD,
                  }}
                >
                  {pillar.step}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 26,
                    textTransform: "uppercase",
                    letterSpacing: "-0.01em",
                    margin: 0,
                    color: BONE_WHITE,
                  }}
                >
                  {pillar.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: 15,
                    lineHeight: 1.6,
                    color: "rgba(245, 241, 232, 0.85)",
                  }}
                >
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverup-specific FAQ */}
      <section style={{ background: BONE_WHITE, color: INK_BLACK, padding: "72px 24px" }}>
        <div style={{ maxWidth: 880, margin: "0 auto" }}>
          <SectionHeading
            surface="light"
            eyebrow="Coverup FAQ"
            heading="Honest coverup answers"
            body={`Everything local clients ask before bringing an old piece into ${SHOP.address.mall}.`}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {COVERUP_FAQS.map((faq, i) => {
              const anchor = `q${i + 1}`;
              return (
                <details
                  key={anchor}
                  id={anchor}
                  className="faq-details"
                  style={{
                    scrollMarginTop: 96,
                    background: "#FFFFFF",
                    color: INK_BLACK,
                    border: "1px solid rgba(10, 10, 10, 0.14)",
                  }}
                >
                  <summary
                    style={{
                      cursor: "pointer",
                      padding: 22,
                      fontWeight: 700,
                      fontSize: 17,
                      listStyle: "none",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 16,
                    }}
                  >
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="faq-icon"
                      style={{
                        flexShrink: 0,
                        width: 26,
                        height: 26,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: BLEED_RED,
                        color: BONE_WHITE,
                        fontSize: 18,
                        fontWeight: 400,
                        lineHeight: 1,
                      }}
                    >
                      +
                    </span>
                  </summary>
                  <div style={{ padding: "0 22px 22px", fontSize: 15, lineHeight: 1.65 }}>
                    <p style={{ margin: 0, marginBottom: 10 }}>{faq.answer}</p>
                    <a
                      href={`#${anchor}`}
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: BLEED_RED,
                        textDecoration: "none",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      Permalink #{anchor}
                    </a>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom booking CTA */}
      <section style={{ padding: "72px 24px" }}>
        <div
          style={{
            maxWidth: 880,
            margin: "0 auto",
            padding: "44px 28px",
            background: BLEED_RED,
            color: BONE_WHITE,
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(34px, 5vw, 52px)",
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              lineHeight: 0.96,
              margin: 0,
              marginBottom: 14,
            }}
          >
            Ready to cover old ink?
          </h2>
          <p
            style={{
              fontSize: 17,
              lineHeight: 1.6,
              margin: "0 auto 28px",
              maxWidth: 620,
              color: "rgba(245, 241, 232, 0.94)",
            }}
          >
            Free consultations at {SHOP.address.mall}, {SHOP.address.city} {SHOP.address.state}.{" "}
            {formatUSD(DEPOSIT_MIN)} {DEPOSIT_POLICY} deposit only when you lock your session.{" "}
            {POLICIES.minAgeShort}.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
            <Link
              href="/book?service=coverups"
              style={{
                display: "inline-block",
                padding: "14px 28px",
                background: BONE_WHITE,
                color: BLEED_RED,
                fontWeight: 700,
                textTransform: "uppercase",
                textDecoration: "none",
                fontSize: 14,
                letterSpacing: "0.02em",
                border: `2px solid ${BONE_WHITE}`,
              }}
            >
              Start Coverup Consultation
            </Link>
            <a
              href={telLink()}
              style={{
                display: "inline-block",
                padding: "14px 28px",
                background: "transparent",
                color: BONE_WHITE,
                fontWeight: 700,
                textTransform: "uppercase",
                textDecoration: "none",
                fontSize: 14,
                letterSpacing: "0.02em",
                border: `2px solid ${BONE_WHITE}`,
              }}
            >
              Call {SHOP.phone.display}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
