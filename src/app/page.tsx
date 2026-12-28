/**
 * Home - /
 *
 * Obsidian Atelier photo-first flagship with 9 distinct, non-repeating layout families:
 *   1. Asymmetric Split Photo Hero (Hero variant="home")
 *   2. Quiet Studio Facts Hairline Strip
 *   3. Asymmetric 5-Piece Bento Portfolio Showcase
 *   4. Coverup Specialty Split Spotlight
 *   5. Horizontal Hairline Services Index
 *   6. Resident Artists Editorial Duo
 *   7. Client Reviews Row (Reviews)
 *   8. Live Studio Feed (InstagramFeed)
 *   9. Visit & Dark-Styled Google Map Split Band
 */

import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import { buildMetadata } from "@/lib/metadata";
import {
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  OG_IMAGE,
  POLICIES,
  SHOP,
  SITE_DESCRIPTION,
  STUDIO_IMAGE,
} from "@/lib/constants";
import { ARTISTS } from "@/data/artists";
import { SHOP_HOURS_SUMMARY } from "@/data/guides";
import type { PortfolioPiece } from "@/types";
import { PORTFOLIO } from "@/data/portfolio";
import { SERVICES } from "@/data/services";
import { cleanPunctuation, formatUSD, mapsEmbedUrl, mapsLink, telLink } from "@/lib/utils";
import Hero from "@/components/Hero";
import InstagramFeed from "@/components/InstagramFeed";
import OptimizedPhoto from "@/components/OptimizedPhoto";
import Reveal from "@/components/Reveal";
import Reviews from "@/components/Reviews";

export const metadata = buildMetadata({
  title: `${SHOP.name} - Custom Tattoos in Johnstown, PA`,
  titleAbsolute: true,
  description: SITE_DESCRIPTION,
  path: "/",
  image: OG_IMAGE,
  keywords: [
    "tattoo Johnstown PA",
    "custom tattoos Johnstown",
    "coverup tattoos",
    "color work tattoo",
    "walk-in tattoo shop",
    "tattoo Johnstown Galleria",
  ],
});

function getPieceOrThrow(id: string): PortfolioPiece & { imageUrl: string } {
  const piece = PORTFOLIO.find((item) => item.id === id);
  if (!piece || !piece.imageUrl) {
    throw new Error(`Missing portfolio piece or imageUrl: ${id}`);
  }
  return { ...piece, imageUrl: piece.imageUrl };
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function HomePage() {
  const bentoAnchor = getPieceOrThrow("isiah-leopard-sleeve");
  const bentoGridPieces = [
    getPieceOrThrow("isiah-joker-mask-leg"),
    getPieceOrThrow("isiah-floral-lilies-fineline"),
    getPieceOrThrow("isiah-mummies-upper-arm"),
    getPieceOrThrow("isiah-bats-forearm"),
  ];

  const coverupLead = getPieceOrThrow("isiah-pinhead-coverup-forearm");
  const coverupSupport = getPieceOrThrow("isiah-skull-hand-coverup");

  const isiah = ARTISTS.find((a) => a.slug === "isiah-jackson") ?? ARTISTS[0]!;
  const courtney = ARTISTS.find((a) => a.slug === "courtney-fetzer") ?? ARTISTS[1]!;

  const openDays = SHOP.hours.filter((h) => h.hours !== "Closed").map((h) => h.day.slice(0, 3));
  const closedDays = SHOP.hours.filter((h) => h.hours === "Closed").map((h) => h.day.slice(0, 3));
  const openDaysSummary =
    openDays.length >= 2 ? `${openDays[0]}-${openDays[openDays.length - 1]}` : openDays[0] ?? "";
  const closedSummary =
    closedDays.length > 0 ? `Closed ${closedDays.join(" & ")}` : "Open daily";

  const studioFacts = [
    {
      label: "Location",
      value: SHOP.address.mall,
      detail: `${SHOP.address.city}, ${SHOP.address.state}`,
    },
    {
      label: "Deposit",
      value: `${formatUSD(DEPOSIT_MIN)} ${DEPOSIT_POLICY}`,
      detail: "Applies toward your tattoo",
    },
    {
      label: "Consultations",
      value: "Always free",
      detail: openDaysSummary ? `Walk-ins welcome ${openDaysSummary}` : "Walk-ins welcome",
    },
    {
      label: "Age Policy",
      value: POLICIES.minAgeShort,
      detail: "Valid photo ID required",
    },
  ];

  return (
    <>
      {/* 1. Asymmetric Split Photo Hero */}
      <Hero
        variant="home"
        headline={"Custom Ink.\nBuilt to Stay."}
        tagline="Custom black-and-grey realism, coverups, and color work at the Johnstown Galleria. Free consultations, walk-ins welcome."
        primaryCta={{ href: "/book", label: "Book Now" }}
        secondaryCta={{ href: "/portfolio", label: "View Portfolio" }}
      />

      {/* 2. Quiet Studio Facts Hairline Strip */}
      <section aria-label="Studio facts" className="border-b border-white/10 bg-canvas">
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
          <dl className="m-0 grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10">
            {studioFacts.map((fact) => (
              <div
                key={fact.label}
                className="lg:px-8 lg:first:pl-0 lg:last:pr-0"
              >
                <dt className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {fact.label}
                </dt>
                <dd className="m-0 mt-1.5 font-display text-lg font-bold tracking-tight text-ink-primary sm:text-xl">
                  {fact.value}
                </dd>
                <dd className="m-0 mt-1 text-xs text-ink-secondary">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Asymmetric 5-Piece Bento Portfolio Showcase */}
      <section className="border-b border-white/10 bg-canvas py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
                  Selected Work
                </div>
                <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.03em] leading-[1.05] text-ink-primary sm:text-4xl lg:text-5xl">
                  Recent Ink From the Chair
                </h2>
              </div>

              <Link href="/portfolio" className="btn-secondary shrink-0 self-start sm:self-auto">
                <span>View Full Portfolio</span>
                <ArrowRight size={16} weight="regular" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {/* 2x2 Anchor Tile */}
              <Link
                href={`/portfolio?style=${encodeURIComponent(bentoAnchor.style)}`}
                className="group flex flex-col no-underline md:col-span-2 lg:col-span-2 lg:row-span-2"
              >
                <div className="relative aspect-square min-h-[260px] flex-1 overflow-hidden rounded-2xl border border-white/10 bg-surface lg:aspect-auto">
                  <OptimizedPhoto
                    src={bentoAnchor.imageUrl}
                    alt={`${bentoAnchor.title} - ${bentoAnchor.style} tattoo on ${bentoAnchor.placement}`}
                    width={900}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] lg:absolute lg:inset-0"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-base font-semibold text-ink-primary transition-colors group-hover:text-accent-text">
                    {bentoAnchor.title}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {bentoAnchor.style} · {bentoAnchor.placement}
                  </span>
                </div>
              </Link>

              {/* 4 Supporting Gallery Tiles */}
              {bentoGridPieces.map((piece) => (
                <Link
                  key={piece.id}
                  href={`/portfolio?style=${encodeURIComponent(piece.style)}`}
                  className="group flex flex-col no-underline"
                >
                  <div className="aspect-square overflow-hidden rounded-2xl border border-white/10 bg-surface">
                    <OptimizedPhoto
                      src={piece.imageUrl}
                      alt={`${piece.title} - ${piece.style} tattoo on ${piece.placement}`}
                      width={700}
                      height={700}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-ink-primary transition-colors group-hover:text-accent-text">
                      {piece.title}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      {piece.style} · {piece.placement}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Coverup Specialty Split Spotlight */}
      <section className="border-b border-white/10 bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                <div className="flex flex-col">
                  <div className="aspect-square overflow-hidden rounded-2xl border border-white/10 bg-canvas">
                    <OptimizedPhoto
                      src={coverupLead.imageUrl}
                      alt={`${coverupLead.title} coverup tattoo on ${coverupLead.placement}`}
                      width={800}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-ink-primary">
                      {coverupLead.title}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      {coverupLead.placement}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:mt-8">
                  <div className="aspect-square overflow-hidden rounded-2xl border border-white/10 bg-canvas">
                    <OptimizedPhoto
                      src={coverupSupport.imageUrl}
                      alt={`${coverupSupport.title} coverup tattoo on ${coverupSupport.placement}`}
                      width={800}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-ink-primary">
                      {coverupSupport.title}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      {coverupSupport.placement}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
                  Coverup Specialty
                </div>
                <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.03em] leading-[1.05] text-ink-primary sm:text-4xl lg:text-5xl">
                  Old Ink Gone for Good
                </h2>
                <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink-secondary">
                  Coverups take careful planning, deep contrast, and honest sizing so the piece underneath never bleeds back through. Bring what you are ready to replace and we will map a clean path forward.
                </p>

                <ul className="m-0 mt-6 list-none space-y-3 p-0">
                  <li className="flex items-start gap-3 text-sm text-ink-primary">
                    <CheckCircle
                      size={18}
                      weight="regular"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-accent-text"
                    />
                    <span>Honest assessment in person before you pay a dollar</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-ink-primary">
                    <CheckCircle
                      size={18}
                      weight="regular"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-accent-text"
                    />
                    <span>Free consultation to check saturation, flow, and realistic scale</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-ink-primary">
                    <CheckCircle
                      size={18}
                      weight="regular"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-accent-text"
                    />
                    <span>Clear quote upfront, or honest advice if fading helps first</span>
                  </li>
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link href="/book?service=coverups" className="btn-primary">
                    Book Coverup Consult
                  </Link>
                  <Link href="/coverups" className="btn-secondary">
                    Coverup Readiness Check
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Horizontal Hairline Services Index */}
      <section className="border-b border-white/10 bg-canvas py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.03em] leading-[1.05] text-ink-primary sm:text-4xl lg:text-5xl">
                  Services & Starting Rates
                </h2>
                <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-ink-secondary">
                  No hidden hourly guesswork. Final quotes are always set in person at your free consultation.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link href="/pricing" className="btn-ghost">
                  Pricing Guide
                </Link>
                <Link href="/services" className="btn-secondary">
                  All Services
                </Link>
              </div>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/book?service=${service.slug}`}
                  className="group grid grid-cols-1 gap-4 px-2 py-6 no-underline transition-colors hover:bg-surface/70 sm:px-4 md:grid-cols-12 md:items-center md:gap-5"
                >
                  <div className="flex items-center gap-4 md:col-span-4">
                    {service.image && (
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-surface sm:h-16 sm:w-16">
                        <OptimizedPhoto
                          src={service.image}
                          alt={service.imageAlt ?? service.name}
                          width={96}
                          height={96}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <h3 className="m-0 font-display text-xl font-bold tracking-tight text-ink-primary transition-colors group-hover:text-accent-text sm:text-2xl">
                      {service.name}
                    </h3>
                  </div>

                  <p className="m-0 line-clamp-2 text-sm leading-relaxed text-ink-secondary md:col-span-4">
                    {cleanPunctuation(service.shortDescription)}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-primary md:col-span-3 md:justify-end">
                    {service.startingPrice && <span>{cleanPunctuation(service.startingPrice)}</span>}
                    {service.startingPrice && service.duration && (
                      <span aria-hidden="true" className="text-ink-muted">
                        ·
                      </span>
                    )}
                    {service.duration && (
                      <span className="text-ink-muted">{cleanPunctuation(service.duration)}</span>
                    )}
                  </div>

                  <div className="flex items-center justify-end text-ink-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-primary md:col-span-1">
                    <ArrowUpRight size={20} weight="regular" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Resident Artists Editorial Duo */}
      <section className="border-b border-white/10 bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.03em] leading-[1.05] text-ink-primary sm:text-4xl lg:text-5xl">
                  Meet the Artists
                </h2>
                <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-ink-secondary">
                  Hands-on guidance from initial sketch to final heal. Pick an artist or stop by and we will match your piece.
                </p>
              </div>

              <Link href="/artists" className="btn-secondary shrink-0 self-start sm:self-auto">
                All Artist Profiles
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Isiah Jackson - studio portrait profile */}
              <Link
                href={`/artists/${isiah.slug}`}
                className="group flex flex-col gap-6 rounded-2xl border border-white/10 bg-canvas p-6 no-underline transition-colors duration-200 hover:border-white/25 sm:flex-row sm:items-center sm:p-8 lg:col-span-7"
              >
                <div className="aspect-square w-full shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-surface sm:h-56 sm:w-48">
                  <OptimizedPhoto
                    src={isiah.photo ?? STUDIO_IMAGE}
                    alt={`${isiah.name} inside the Bleeding Ink studio`}
                    width={600}
                    height={700}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="font-mono text-xs uppercase tracking-wider text-accent-text">
                    {isiah.role}
                  </div>
                  <h3 className="m-0 mt-2 font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
                    {isiah.name}
                  </h3>
                  <p className="mt-3 mb-0 line-clamp-3 text-sm leading-relaxed text-ink-secondary">
                    {cleanPunctuation(isiah.bio)}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {isiah.specialties.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-surface px-3 py-1 font-mono text-xs text-ink-secondary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-primary transition-colors group-hover:text-accent-text">
                    <span>View profile & portfolio</span>
                    <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                  </div>
                </div>
              </Link>

              {/* Courtney Fetzer - clean monogram profile */}
              <Link
                href={`/artists/${courtney.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-canvas p-6 no-underline transition-colors duration-200 hover:border-white/25 sm:p-8 lg:col-span-5"
              >
                <div>
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-surface font-display text-2xl font-bold text-ink-primary">
                    {getInitials(courtney.name)}
                  </div>
                  <div className="mt-5 font-mono text-xs uppercase tracking-wider text-accent-text">
                    {courtney.role}
                  </div>
                  <h3 className="m-0 mt-2 font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
                    {courtney.name}
                  </h3>
                  <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary">
                    {cleanPunctuation(courtney.bio)}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {courtney.specialties.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-surface px-3 py-1 font-mono text-xs text-ink-secondary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-primary transition-colors group-hover:text-accent-text">
                  <span>View artist profile</span>
                  <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                </div>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Client Reviews Row */}
      <section className="border-b border-white/10 bg-canvas py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <Reviews />
          </Reveal>
        </div>
      </section>

      {/* 8. Live Studio Feed */}
      <section className="border-b border-white/10 bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <InstagramFeed />
          </Reveal>
        </div>
      </section>

      {/* 9. Visit & Dark-Styled Google Map Split Band */}
      <section className="bg-canvas py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <div className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
                  {SHOP.address.mall}
                </div>
                <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.03em] leading-[1.05] text-ink-primary sm:text-4xl lg:text-5xl">
                  Visit the Studio
                </h2>

                <div className="mt-6 space-y-2 text-base leading-relaxed text-ink-secondary">
                  <div className="font-semibold text-ink-primary">{SHOP.address.mall}</div>
                  <div>
                    {SHOP.address.street}
                    {SHOP.address.suite ? `, ${SHOP.address.suite}` : ""}
                  </div>
                  <div>
                    {SHOP.address.city}, {SHOP.address.state} {SHOP.address.zip}
                  </div>
                </div>

                <div className="mt-5 font-mono text-xs text-ink-secondary">
                  <div>{cleanPunctuation(SHOP_HOURS_SUMMARY)}</div>
                  <div className="mt-1 text-ink-muted">{closedSummary}</div>
                </div>

                <div className="mt-5">
                  <a
                    href={telLink()}
                    className="inline-flex items-center gap-2 font-mono text-lg font-semibold text-accent-text no-underline transition-colors hover:text-ink-primary"
                    aria-label={`Call Bleeding Ink at ${SHOP.phone.display}`}
                  >
                    <Phone size={18} weight="regular" aria-hidden="true" />
                    <span>{SHOP.phone.display}</span>
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link href="/book" className="btn-primary">
                    Book Now
                  </Link>
                  <a
                    href={mapsLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <MapPin size={16} weight="regular" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/10 bg-surface lg:col-span-7">
                <iframe
                  src={mapsEmbedUrl()}
                  width="100%"
                  height="360"
                  className="block w-full border-0 [filter:grayscale(0.35)_invert(0.92)_hue-rotate(180deg)_contrast(0.95)]"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map showing ${SHOP.address.mall} location`}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
