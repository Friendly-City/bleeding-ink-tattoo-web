/**
 * Walk-In & Flash Hub - /flash.
 *
 * Shows live shop status, honest walk-in expectations, quick-reference size &
 * starting-price ranges, 4 real fine-line / blackwork portfolio examples via
 * PortfolioCard (OptimizedPhoto WebP delivery), and tap-to-call + /book CTAs.
 */

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Phone } from "@phosphor-icons/react/dist/ssr";
import OpenStatusBadge from "@/components/OpenStatusBadge";
import PageHeader from "@/components/PageHeader";
import PortfolioCard from "@/components/PortfolioCard";
import { SHOP_HOURS_SUMMARY } from "@/data/guides";
import { PORTFOLIO } from "@/data/portfolio";
import { getService } from "@/data/services";
import {
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  POLICIES,
  SHOP,
} from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { cleanPunctuation, formatUSD, mapsLink, telLink } from "@/lib/utils";
import type { PortfolioPiece } from "@/types";

const HOURS_TEXT = cleanPunctuation(SHOP_HOURS_SUMMARY);

export const metadata = buildMetadata({
  title: "Walk-In Tattoos & Flash in Johnstown, PA",
  description: `Walk-in tattoos and flash-style pieces at ${SHOP.name} inside ${SHOP.address.mall}, ${SHOP.address.city}, ${SHOP.address.state}. Open ${HOURS_TEXT}. Free consultations, ${POLICIES.minAgeShort}, ${formatUSD(DEPOSIT_MIN)} ${DEPOSIT_POLICY} deposit to reserve custom sessions.`,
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
    body: `Walk-in availability runs ${HOURS_TEXT} inside ${SHOP.address.mall}. Best suited for small and medium pieces, and you can call ahead to check the current wait.`,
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
    size: 'Up to ~2-3"',
    range: "Quoted in person",
    duration: "30-60 min",
    notes: "Initials, minimalist symbols, crisp dates, or tiny single-needle pieces.",
  },
  {
    tier: "Small Palm-Size",
    size: '~3-4"',
    range: CUSTOM_STARTING,
    duration: "1-2 hr",
    notes: "Bold blackwork accents, memorial paw prints, small swallows, and clean linework.",
  },
  {
    tier: "Medium Piece",
    size: '~4-8"',
    range: COLOR_STARTING,
    duration: "2-3 hr",
    notes: "Larger forearm or lower-leg work, shaded clusters, or saturated color accents.",
  },
  {
    tier: "Walk-In Consultation",
    size: "Any size",
    range: "Always free",
    duration: "15-30 min",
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
      <PageHeader
        eyebrow="WALK-INS / FLASH"
        headline="Walk-Ins & Flash"
        description={`First-come small and medium work ${HOURS_TEXT} inside ${SHOP.address.mall}, or book ahead to lock dedicated chair time.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Walk-Ins & Flash", href: "/flash" },
        ]}
        actions={
          <>
            <Link href="/book" className="btn-primary whitespace-nowrap">
              Book Now
            </Link>
            <a href="#walk-in-examples" className="btn-secondary whitespace-nowrap">
              See Style Examples
            </a>
          </>
        }
      />

      {/* Live status & quick call bar */}
      <section
        aria-label="Live studio status and directions"
        className="border-b border-white/10 bg-surface/60 py-5"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3.5">
            <OpenStatusBadge />
            <p className="m-0 text-sm leading-relaxed text-ink-secondary">
              <strong className="font-semibold text-ink-primary">{SHOP.address.mall}</strong>
              {" / "}
              {fullAddress}
              {" / "}
              <span className="font-mono text-xs text-ink-muted">{HOURS_TEXT}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a href={telLink()} className="btn-primary whitespace-nowrap px-4 py-2.5 text-xs">
              <Phone size={15} weight="regular" aria-hidden="true" />
              <span>Call {SHOP.phone.display}</span>
            </a>
            <a
              href={mapsLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary whitespace-nowrap px-4 py-2.5 text-xs"
            >
              <span>Directions</span>
              <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Walk-in expectations */}
      <section className="bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              How walk-ins work
            </h2>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Straightforward expectations so you know what to bring, when to swing by, and when booking ahead makes more sense.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WALK_IN_EXPECTATIONS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-surface p-6"
              >
                <span className="font-mono text-xs font-medium tracking-wider text-accent-text">
                  {item.step}
                </span>
                <h3 className="m-0 font-display text-xl font-bold tracking-[-0.01em] text-ink-primary">
                  {item.title}
                </h3>
                <p className="m-0 text-sm leading-relaxed text-ink-secondary">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Size & starting-range reference cards */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              Walk-in sizes &amp; starting ranges
            </h2>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Honest starting floors for typical walk-in pieces. Exact quotes depend on detail, placement, and shading and are always confirmed before any ink goes down.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SIZE_RANGES.map((card) => (
              <div
                key={card.tier}
                className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-surface p-6"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                  <span>{card.tier}</span>
                  <span className="font-mono text-ink-muted">{card.size}</span>
                </div>
                <div className="font-mono text-2xl font-bold leading-tight text-ink-primary">
                  {card.range}
                </div>
                <p className="m-0 text-sm leading-relaxed text-ink-secondary">{card.notes}</p>
                <div className="mt-auto border-t border-white/10 pt-3 font-mono text-xs text-ink-muted">
                  Typical sit: {card.duration}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 mb-0 max-w-[65ch] text-sm leading-relaxed text-ink-secondary">
            {cleanPunctuation(POLICIES.pricingPosture)} Larger pieces, sleeves, and coverups are best scheduled ahead with a{" "}
            {formatUSD(DEPOSIT_MIN)} {DEPOSIT_POLICY} deposit.
          </p>
        </div>
      </section>

      {/* Real walk-in-friendly portfolio examples */}
      <section
        id="walk-in-examples"
        className="scroll-mt-24 border-t border-white/10 bg-canvas py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
              Small / Fine-Line / Blackwork
            </div>
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              Real walk-in style examples
            </h2>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Representative smaller and medium pieces tattooed by {SHOP.owner} inside {SHOP.address.mall}. Bring a similar vibe or your own reference and we will customize the piece to fit your placement.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {walkInPieces.map((piece) => (
              <PortfolioCard key={piece.id} piece={piece} />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm font-semibold">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-accent-text no-underline transition-colors hover:text-ink-primary"
            >
              <span>Browse full portfolio</span>
              <ArrowRight size={15} weight="regular" aria-hidden="true" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 text-ink-secondary no-underline transition-colors hover:text-ink-primary"
            >
              <span>See full pricing details</span>
              <ArrowRight size={15} weight="regular" aria-hidden="true" />
            </Link>
            <Link
              href="/gift-cards"
              className="inline-flex items-center gap-1.5 text-ink-secondary no-underline transition-colors hover:text-ink-primary"
            >
              <span>Shopping for a gift card?</span>
              <ArrowRight size={15} weight="regular" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/15 bg-surface p-8 text-center sm:p-10">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              Want to swing by today?
            </h2>
            <p className="mx-auto mt-3 mb-0 max-w-[56ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
              Call ahead to check current walk-in wait time at {SHOP.address.mall}, or send your idea online to lock a dedicated session with a{" "}
              {formatUSD(DEPOSIT_MIN)} {DEPOSIT_POLICY} deposit. {POLICIES.minAgeShort}.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a href={telLink()} className="btn-primary whitespace-nowrap">
                <Phone size={16} weight="regular" aria-hidden="true" />
                <span>Call {SHOP.phone.display}</span>
              </a>
              <Link href="/book" className="btn-secondary whitespace-nowrap">
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
