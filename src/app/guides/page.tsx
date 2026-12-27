/**
 * Guides hub — /guides.
 *
 * Evergreen local SEO guides for Johnstown & Cambria County clients:
 * first tattoos, coverups, and honest tattoo pricing.
 */

import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import Hero from "@/components/Hero";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import { GUIDES, SHOP_HOURS_SUMMARY } from "@/data/guides";
import {
  ASH_GRAY,
  BLEED_RED,
  BLEED_RED_BRIGHT,
  BONE_WHITE,
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  GOLD,
  INK_BLACK,
  OG_IMAGE,
  POLICIES,
  SHOP,
} from "@/lib/constants";
import { formatUSD, telLink } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Johnstown Tattoo Guides",
  description: `Honest local tattoo guides from ${SHOP.name} inside ${SHOP.address.mall}, ${SHOP.address.city}, ${SHOP.address.state}: first tattoo prep, coverup planning, and piece-based pricing with ${formatUSD(DEPOSIT_MIN)} ${DEPOSIT_POLICY} deposits.`,
  path: "/guides",
  image: OG_IMAGE,
  keywords: [
    "johnstown tattoo guide",
    "first tattoo johnstown pa",
    "tattoo coverup guide johnstown",
    "tattoo pricing johnstown pa",
    "cambria county tattoo tips",
    "bleeding ink guides",
  ],
});

const RESOURCE_LINKS = [
  {
    href: "/coverups",
    label: "Coverups & Readiness Checker",
    description: "Run a quick 4-question gut check before booking a coverup consult.",
  },
  {
    href: "/aftercare",
    label: "Aftercare Tracker & Care Sheet",
    description: "Step-by-step healing timeline with a printable shop sheet.",
  },
  {
    href: "/pricing",
    label: "Starting Prices",
    description: `Free consultations, transparent starting floors, and ${formatUSD(DEPOSIT_MIN)} deposit terms.`,
  },
  {
    href: "/portfolio",
    label: "Studio Portfolio",
    description: "Representative black & grey, color, and coverup pieces by our team.",
  },
];

export default function GuidesHubPage() {
  return (
    <>
      <Hero
        variant="compact"
        eyebrow="Johnstown & Cambria County"
        headline="TATTOO GUIDES"
        tagline={`Straight answers on your first sit, coverups, and pricing — direct from ${SHOP.address.mall}.`}
        primaryCta={{ href: "/book", label: "Book Free Consultation" }}
        secondaryCta={{ href: "/portfolio", label: "See Portfolio" }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
        ]}
      />

      {/* Evergreen guides grid */}
      <section style={{ padding: "56px 24px 80px", background: INK_BLACK, color: BONE_WHITE }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHeading
            surface="dark"
            eyebrow="Evergreen Resources"
            heading="Plan before you sit"
            body={`Written for real local clients around ${SHOP.address.city}, Richland, Westmont, and Windber — zero guesswork, zero hidden rules.`}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: 24,
            }}
          >
            {GUIDES.map((guide, index) => (
              <article
                key={guide.slug}
                style={{
                  background: "rgba(245, 241, 232, 0.04)",
                  border: "1px solid rgba(245, 241, 232, 0.16)",
                  padding: 32,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: 12,
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  <span style={{ color: BLEED_RED_BRIGHT }}>Guide 0{index + 1}</span>
                  <span style={{ color: GOLD }}>{guide.readTime}</span>
                </div>

                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(26px, 3vw, 34px)",
                    lineHeight: 1.02,
                    textTransform: "uppercase",
                    letterSpacing: "-0.01em",
                    margin: 0,
                  }}
                >
                  <Link
                    href={`/guides/${guide.slug}`}
                    style={{ color: BONE_WHITE, textDecoration: "none" }}
                  >
                    {guide.title}
                  </Link>
                </h2>

                <p
                  style={{
                    fontSize: 15,
                    lineHeight: 1.65,
                    color: "rgba(245, 241, 232, 0.82)",
                    margin: 0,
                  }}
                >
                  {guide.excerpt}
                </p>

                <div
                  style={{
                    marginTop: "auto",
                    paddingTop: 18,
                    borderTop: "1px solid rgba(245, 241, 232, 0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <span style={{ fontSize: 12, color: "rgba(245, 241, 232, 0.65)" }}>
                    {guide.sections.length} sections
                  </span>
                  <Link
                    href={`/guides/${guide.slug}`}
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      color: BLEED_RED_BRIGHT,
                      textDecoration: "none",
                    }}
                  >
                    Read guide →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-links to shop tools & pages */}
      <section style={{ background: BONE_WHITE, color: INK_BLACK, padding: "72px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHeading
            surface="light"
            eyebrow="Keep Exploring"
            heading="Tools & shop pages"
            body="Jump straight to the interactive pages and policies referenced inside these guides."
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 20,
            }}
          >
            {RESOURCE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  padding: 24,
                  background: "#FFFFFF",
                  border: "1px solid rgba(10, 10, 10, 0.14)",
                  color: INK_BLACK,
                  textDecoration: "none",
                }}
              >
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    color: BLEED_RED,
                  }}
                >
                  {item.label} →
                </span>
                <span style={{ fontSize: 14, lineHeight: 1.55, color: ASH_GRAY }}>
                  {item.description}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{ padding: "72px 24px", background: INK_BLACK }}>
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
              fontSize: "clamp(32px, 5vw, 50px)",
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              lineHeight: 0.96,
              margin: 0,
              marginBottom: 14,
            }}
          >
            Have a question we missed?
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
            Walk into {SHOP.address.mall} ({SHOP_HOURS_SUMMARY}) for a free consultation, or lock your session with a{" "}
            {formatUSD(DEPOSIT_MIN)} {DEPOSIT_POLICY} deposit. {POLICIES.minAgeShort}.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
            <Link
              href="/book"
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
              Book Free Consultation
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
