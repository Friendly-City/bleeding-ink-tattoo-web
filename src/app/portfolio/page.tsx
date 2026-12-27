/**
 * Portfolio — /portfolio.
 *
 * Showcases verified pieces in src/data/portfolio.ts with style/artist filters,
 * URL query param sync, and accessible full-res PortfolioLightbox.
 */

import { Suspense } from "react";
import { buildMetadata } from "@/lib/metadata";
import Hero from "@/components/Hero";
import Breadcrumbs from "@/components/Breadcrumbs";
import PortfolioGrid from "@/components/PortfolioGrid";
import Button from "@/components/Button";
import { BONE_WHITE, DEPOSIT_MIN, INK_BLACK } from "@/lib/constants";
import { formatUSD } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Browse recent tattoos by Isiah Jackson at Bleeding Ink in Johnstown, PA — black & grey, color work, blackwork, and coverups. Filter by style and inspect pieces up close.",
  path: "/portfolio",
  image: "/og/portfolio.png",
  keywords: [
    "tattoo portfolio johnstown pa",
    "black and grey tattoos johnstown",
    "color tattoos johnstown",
    "blackwork tattoos",
    "tattoo coverup portfolio",
  ],
});

export default function PortfolioPage() {
  return (
    <>
      <Hero
        variant="compact"
        eyebrow="Portfolio"
        headline="OUR WORK"
        tagline="Real tattoos inked at Bleeding Ink. Tap any piece to zoom in — see something you love? Book a consultation."
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Portfolio", href: "/portfolio" },
        ]}
      />

      <section style={{ padding: "36px 20px 72px", background: INK_BLACK }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px, 4vw, 38px)",
              margin: 0,
              marginBottom: 12,
              color: BONE_WHITE,
              textTransform: "uppercase",
              letterSpacing: "-0.01em",
              textAlign: "center",
            }}
          >
            The Studio Collection
          </h2>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.6,
              color: BONE_WHITE,
              opacity: 0.78,
              maxWidth: 680,
              margin: "0 auto 32px",
              textAlign: "center",
            }}
          >
            A curated selection of recent work across our core styles. Tap any photo to inspect detail or filter by style — every piece shown was inked in-studio at the Johnstown Galleria.
          </p>
          <Suspense
            fallback={
              <p style={{ textAlign: "center", color: BONE_WHITE, opacity: 0.7, padding: "40px 0" }}>
                Loading portfolio…
              </p>
            }
          >
            <PortfolioGrid />
          </Suspense>
        </div>
      </section>

      {/* CTA strip */}
      <section
        style={{
          padding: "72px 20px",
          background: BONE_WHITE,
          color: INK_BLACK,
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 5vw, 56px)",
              margin: 0,
              marginBottom: 16,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
            }}
          >
            See something you like?
          </h2>
          <p
            style={{
              fontSize: 17,
              lineHeight: 1.6,
              opacity: 0.8,
              margin: 0,
              marginBottom: 32,
            }}
          >
            Bring your idea — or let us help shape it. Free consultation, walk-ins welcome, {formatUSD(DEPOSIT_MIN)} deposit secures your slot.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            <Button href="/book" variant="primary" surface="light">
              Book a Session
            </Button>
            <Button href="/contact" variant="secondary" surface="light">
              Ask a Question
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
