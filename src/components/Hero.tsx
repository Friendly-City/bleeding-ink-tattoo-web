/**
 * Hero - Obsidian Atelier asymmetric photo-first split hero for Home,
 * plus a clean obsidian compact header fallback for transitional inner pages.
 *
 * Server Component (zero client JS beyond the OpenStatusBadge leaf).
 */

import Link from "next/link";
import OpenStatusBadge from "@/components/OpenStatusBadge";
import OptimizedPhoto from "@/components/OptimizedPhoto";

export interface HeroProps {
  variant?: "home" | "compact";
  headline: string;
  tagline?: string;
  eyebrow?: string;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  backgroundImage?: string;
}

const HERO_PHOTOS = [
  {
    src: "/images/portfolio/isiah/leopard-sleeve.jpg",
    alt: "Black-and-grey prowling leopard realism sleeve tattooed by Isiah Jackson",
  },
  {
    src: "/images/portfolio/isiah/joker-mask-leg.jpg",
    alt: "Full-color dual Joker mask tattoo tattooed by Isiah Jackson",
  },
  {
    src: "/images/portfolio/isiah/pinhead-coverup-forearm.jpg",
    alt: "Black-and-grey Hellraiser Pinhead coverup forearm sleeve by Isiah Jackson",
  },
] as const;

export default function Hero({
  variant = "home",
  headline,
  tagline,
  eyebrow,
  primaryCta,
  secondaryCta,
  backgroundImage,
}: HeroProps) {
  if (variant === "compact") {
    return (
      <section
        className="relative overflow-hidden border-b border-white/10 bg-canvas pt-28 pb-10 sm:pt-32 sm:pb-12"
        style={
          backgroundImage
            ? {
                backgroundImage: `linear-gradient(rgba(11, 11, 14, 0.72), rgba(11, 11, 14, 0.94)), url(${backgroundImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : undefined
        }
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          {eyebrow && (
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
              {eyebrow}
            </div>
          )}

          <h1 className="max-w-4xl font-display text-4xl font-bold tracking-[-0.03em] leading-[1.05] text-ink-primary sm:text-5xl lg:text-6xl">
            {headline}
          </h1>

          {tagline && (
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
              {tagline}
            </p>
          )}

          {(primaryCta || secondaryCta) && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {primaryCta && (
                <Link href={primaryCta.href} className="btn-primary whitespace-nowrap">
                  {primaryCta.label}
                </Link>
              )}
              {secondaryCta && (
                <Link href={secondaryCta.href} className="btn-secondary whitespace-nowrap">
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="flex min-h-[min(88dvh,820px)] items-center border-b border-white/10 bg-canvas pt-24 pb-12 lg:pt-28 lg:pb-14">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 55% - live status, 2-line display headline, concise copy, dual pills */}
          <div className="lg:col-span-7">
            <div className="mb-6">
              <OpenStatusBadge />
            </div>

            <h1 className="max-w-xl whitespace-pre-line font-display text-4xl font-bold tracking-[-0.03em] leading-[1.05] text-ink-primary sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
              {headline}
            </h1>

            {tagline && (
              <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
                {tagline}
              </p>
            )}

            {(primaryCta || secondaryCta) && (
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {primaryCta && (
                  <Link href={primaryCta.href} className="btn-primary whitespace-nowrap">
                    {primaryCta.label}
                  </Link>
                )}
                {secondaryCta && (
                  <Link href={secondaryCta.href} className="btn-secondary whitespace-nowrap">
                    {secondaryCta.label}
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Right 45% - asymmetric 3-photo gallery collage with zero text overlays */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-12 gap-3 sm:gap-4">
              <div className="relative col-span-7 min-h-[240px] overflow-hidden rounded-2xl border border-white/10 bg-surface">
                <OptimizedPhoto
                  src={HERO_PHOTOS[0].src}
                  alt={HERO_PHOTOS[0].alt}
                  width={900}
                  height={1125}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>

              <div className="col-span-5 grid grid-rows-2 gap-3 sm:gap-4">
                <div className="aspect-square overflow-hidden rounded-2xl border border-white/10 bg-surface">
                  <OptimizedPhoto
                    src={HERO_PHOTOS[1].src}
                    alt={HERO_PHOTOS[1].alt}
                    width={900}
                    height={900}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-square overflow-hidden rounded-2xl border border-white/10 bg-surface">
                  <OptimizedPhoto
                    src={HERO_PHOTOS[2].src}
                    alt={HERO_PHOTOS[2].alt}
                    width={900}
                    height={900}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
