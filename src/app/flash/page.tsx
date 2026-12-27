/**
 * Walk-In & Flash Hub — /flash.
 *
 * Shows live shop status, honest walk-in expectations, quick-reference size &
 * starting-price ranges (no fabricated slot counts or timers), real small /
 * fine-line / blackwork portfolio examples via PortfolioCard (OptimizedPhoto
 * WebP delivery), and direct tap-to-call + /book CTAs.
 */

import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import Hero from "@/components/Hero";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import OpenStatusBadge from "@/components/OpenStatusBadge";
import PortfolioCard from "@/components/PortfolioCard";
import { PORTFOLIO } from "@/data/portfolio";
import { SHOP_HOURS_SUMMARY } from "@/data/guides";
import { getService } from "@/data/services";
import type { PortfolioPiece } from "@/types";
import {
  ASH_GRAY,
  BLEED_RED,
  BLEED_RED_BRIGHT,
  BONE_WHITE,
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  GOLD,
  INK_BLACK,
  POLICIES,
  SHOP,
} from "@/lib/constants";
import { formatUSD, mapsLink, telLink } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Walk-In Tattoos & Flash in Johnstown, PA",
  description: `Walk-in tattoos and flash-style pieces at ${SHOP.name} inside ${SHOP.address.mall}, ${SHOP.address.city}, ${SHOP.address.state}. Open ${SHOP_HOURS_SUMMARY}. Free consultations, ${POLICIES.minAgeShort}, ${formatUSD(DEPOSIT_MIN)} ${DEPOSIT_POLICY} deposit to reserve custom sessions.`,
  path: "/flash",
  image: "/og/portfolio.png",
  keywords: [
    "walk in tattoo johnstown pa",
    "flash tattoo johnstown",
    "same day tattoo johnstown galleria",
    "small tattoo johnstown pa",
    "fine line tattoo walk in cambria county",
    "bleeding ink walk ins",
  ],
});

const WALK_IN_PIECE_IDS = [
  "isiah-sleeping-cat-fineline",
  "isiah-swallow-neck",
  "isiah-memorial-paw-dotwork",
  "isiah-bats-forearm",
] as const;

const CUSTOM_STARTING = getService("custom-tattoos")?.startingPrice ?? `From ${formatUSD(150)}`;
const COLOR_STARTING = getService("color-work")?.startingPrice ?? `From ${formatUSD(180)}`;

const WALK_IN_EXPECTATIONS = [
  {
    step: "01",
    title: "First-Come, First-Served",
    body: `Walk-in availability runs ${SHOP_HOURS_SUMMARY} inside ${SHOP.address.mall}. Best suited for small and medium pieces — call ahead if you want to check the current wait.`,
  },
  {
    step: "02",
    title: "Free Consultations",
    body: "Not sure on size, placement, or coverup feasibility? Drop in for a quick conversation and honest upfront quote with zero pressure to commit on the spot.",
  },
  {
    step: "03",
    title: "Valid Photo ID Required",
    body: `${POLICIES.minAge}. Bring a current government-issued photo ID even for small initials, tiny symbols, or matching flash pieces.`,
  },
  {
    step: "04",
    title: "Simple Payment & Deposits",
    body: `${POLICIES.paymentMethods} accepted. Same-day walk-ins settle when finished; booking a future custom slot takes a ${formatUSD(DEPOSIT_MIN)} ${DEPOSIT_POLICY} deposit applied to your final price.`,
  },
] as const;

const SIZE_RANGES = [
  {
    tier: "Tiny / Fine-Line",
    size: "Up to ~2–3″",
    range: `${formatUSD(100)}–${formatUSD(150)}`,
    duration: "30–60 min",
    notes: "Initials, minimalist symbols, crisp dates, or tiny single-needle pieces.",
  },
  {
    tier: "Small Palm-Size",
    size: "~3–4″",
    range: CUSTOM_STARTING,
    duration: "1–2 hr",
    notes: "Bold blackwork accents, memorial paw prints, small swallows, and clean linework.",
  },
  {
    tier: "Medium Piece",
    size: "~4–8″",
    range: COLOR_STARTING,
    duration: "2–3 hr",
    notes: "Larger forearm or lower-leg work, shaded clusters, or saturated color accents.",
  },
  {
    tier: "Walk-In Consultation",
    size: "Any size",
    range: "Always free",
    duration: "15–30 min",
    notes: "Bring reference images or an old tattoo to plan custom work, sleeves, or coverups.",
  },
] as const;

export default function FlashPage() {
  const walkInPieces = WALK_IN_PIECE_IDS.map((id) =>
    PORTFOLIO.find((piece) => piece.id === id)
  ).filter((piece): piece is PortfolioPiece => Boolean(piece));

  const fullAddress = `${SHOP.address.street}, ${SHOP.address.city}, ${SHOP.address.state} ${SHOP.address.zip}`;

  return (
    <>
      <Hero
        variant="compact"
        eyebrow={`${SHOP.address.mall} · Walk-Ins Welcome`}
        headline="WALK-INS & FLASH"
        tagline={`First-come small & medium work ${SHOP_HOURS_SUMMARY} — or book ahead to lock your chair.`}
        primaryCta={{ href: "/book", label: "Book a Session" }}
        secondaryCta={{ href: "#walk-in-examples", label: "See Style Examples" }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Walk-Ins & Flash", href: "/flash" },
        ]}
      />

      {/* Live status & quick call bar */}
      <section
        style={{
          background: INK_BLACK,
          borderTop: "1px solid rgba(245, 241, 232, 0.14)",
          borderBottom: "1px solid rgba(245, 241, 232, 0.14)",
          padding: "24px",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14 }}>
            <OpenStatusBadge />
            <div style={{ fontSize: 14, color: BONE_WHITE, lineHeight: 1.5 }}>
              <strong>{SHOP.address.mall}</strong> · {fullAddress} · {SHOP_HOURS_SUMMARY}
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <a
              href={telLink()}
              className="btn-primary"
              style={{ fontSize: 13, padding: "10px 18px", whiteSpace: "nowrap" }}
            >
              Call {SHOP.phone.display}
            </a>
            <a
              href={mapsLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-dark"
              style={{ fontSize: 13, padding: "10px 18px", whiteSpace: "nowrap" }}
            >
              Directions ↗
            </a>
          </div>
        </div>
      </section>

      {/* Walk-in expectations */}
      <section style={{ background: BONE_WHITE, color: INK_BLACK, padding: "72px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHeading
            surface="light"
            eyebrow="Before You Head In"
            heading="How walk-ins work"
            body="Straightforward expectations so you know what to bring, when to swing by, and when booking ahead makes more sense."
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 20,
            }}
          >
            {WALK_IN_EXPECTATIONS.map((item) => (
              <div
                key={item.step}
                style={{
                  background: "#FFFFFF",
                  border: "1px solid rgba(10, 10, 10, 0.14)",
                  padding: 28,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 32,
                    lineHeight: 1,
                    color: BLEED_RED,
                  }}
                >
                  {item.step}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 24,
                    textTransform: "uppercase",
                    letterSpacing: "-0.01em",
                    margin: 0,
                    color: INK_BLACK,
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: ASH_GRAY }}>
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Size & starting-range reference cards (pure INK_BLACK border-only for WCAG AA) */}
      <section style={{ background: INK_BLACK, color: BONE_WHITE, padding: "72px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHeading
            surface="dark"
            eyebrow="Quick Reference"
            heading="Walk-in sizes & starting ranges"
            body="Honest starting floors for typical walk-in pieces — exact quotes depend on detail, placement, and shading and are always confirmed before any ink goes down."
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 20,
            }}
          >
            {SIZE_RANGES.map((card) => (
              <div
                key={card.tier}
                style={{
                  background: INK_BLACK,
                  border: "1px solid rgba(245, 241, 232, 0.18)",
                  padding: 28,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.14em",
                    color: BLEED_RED_BRIGHT,
                  }}
                >
                  {card.tier} · {card.size}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 34,
                    lineHeight: 1.05,
                    color: GOLD,
                  }}
                >
                  {card.range}
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: 14,
                    lineHeight: 1.6,
                    color: "rgba(245, 241, 232, 0.85)",
                  }}
                >
                  {card.notes}
                </p>
                <div
                  style={{
                    marginTop: "auto",
                    paddingTop: 12,
                    borderTop: "1px solid rgba(245, 241, 232, 0.12)",
                    fontSize: 12,
                    color: "rgba(245, 241, 232, 0.72)",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  Typical sit: {card.duration}
                </div>
              </div>
            ))}
          </div>

          <p
            style={{
              marginTop: 24,
              marginBottom: 0,
              fontSize: 14,
              lineHeight: 1.6,
              color: "rgba(245, 241, 232, 0.78)",
              maxWidth: 820,
            }}
          >
            {POLICIES.pricingPosture} Larger pieces, sleeves, and coverups are best scheduled ahead with a{" "}
            {formatUSD(DEPOSIT_MIN)} {DEPOSIT_POLICY} deposit.
          </p>
        </div>
      </section>

      {/* Real walk-in-friendly portfolio examples */}
      <section
        id="walk-in-examples"
        style={{
          background: BONE_WHITE,
          color: INK_BLACK,
          padding: "72px 24px",
          scrollMarginTop: 80,
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionHeading
            surface="light"
            eyebrow="Small · Fine-Line · Blackwork"
            heading="Real walk-in style examples"
            body={`Representative smaller and medium pieces tattooed by ${SHOP.owner} inside ${SHOP.address.mall}. Bring a similar vibe or your own reference — we customize every piece to fit your placement.`}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 24,
            }}
          >
            {walkInPieces.map((piece) => (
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
            <Link href="/portfolio" style={{ color: BLEED_RED, textDecoration: "none" }}>
              Browse full portfolio →
            </Link>
            <Link href="/pricing" style={{ color: BLEED_RED, textDecoration: "none" }}>
              See full pricing details →
            </Link>
            <Link href="/gift-cards" style={{ color: INK_BLACK, textDecoration: "none" }}>
              Shopping for a gift card? →
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{ background: INK_BLACK, padding: "72px 24px" }}>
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
            Want to swing by today?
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
            Call ahead to check current walk-in wait time at {SHOP.address.mall}, or send your idea online to lock a dedicated session with a{" "}
            {formatUSD(DEPOSIT_MIN)} {DEPOSIT_POLICY} deposit. {POLICIES.minAgeShort}.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
            <a
              href={telLink()}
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
              Call {SHOP.phone.display}
            </a>
            <Link
              href="/book"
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
              Book a Session
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
