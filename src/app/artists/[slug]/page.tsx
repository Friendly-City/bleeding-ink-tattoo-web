/**
 * Artist detail page - /artists/[slug].
 *
 * Auto-generates one page per entry in src/data/artists.ts.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Phone } from "@phosphor-icons/react/dist/ssr";
import OptimizedPhoto from "@/components/OptimizedPhoto";
import PageHeader from "@/components/PageHeader";
import PortfolioCard from "@/components/PortfolioCard";
import { ARTISTS, getArtist } from "@/data/artists";
import { PORTFOLIO } from "@/data/portfolio";
import {
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  SHOP,
  SITE_URL,
} from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { cleanPunctuation, formatUSD, telLink } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ARTISTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const artist = getArtist(slug);
  if (!artist) return { title: "Artist not found" };
  return buildMetadata({
    title: `${artist.name} - ${artist.role}`,
    description: cleanPunctuation(artist.bio),
    path: `/artists/${artist.slug}`,
    artist: artist.slug,
    image: "/og/artists.png",
  });
}

export default async function ArtistDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const artist = getArtist(slug);

  if (!artist) {
    notFound();
  }

  const firstName = artist.name.split(" ")[0];
  const initials = artist.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  const instagramUrl = artist.instagram
    ? `https://www.instagram.com/${artist.instagram}/`
    : null;

  const artistPieces = PORTFOLIO.filter(
    (p) => p.artist === artist.slug && p.imageUrl
  ).slice(0, 4);

  const tenureLabel =
    artist.joinedYear > 2024 ? `Joined ${artist.joinedYear}` : "Owner";

  return (
    <>
      <PageHeader
        eyebrow="Artist Profile"
        headline={artist.name}
        description={`${artist.role} · ${tenureLabel}`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Artists", href: "/artists" },
          { label: artist.name, href: `/artists/${artist.slug}` },
        ]}
        actions={
          <>
            <Link href={`/book?artist=${artist.slug}`} className="btn-primary">
              <span>Book with {firstName}</span>
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
            {instagramUrl && (
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary border-white/40 hover:border-white/60"
              >
                <span>Instagram</span>
                <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
              </a>
            )}
          </>
        }
      />

      <section className="bg-canvas py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Portrait / Monogram */}
            <div className="lg:col-span-5">
              {artist.photo ? (
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-surface">
                  <OptimizedPhoto
                    src={artist.photo}
                    alt={`${artist.name} inside the Bleeding Ink studio`}
                    width={960}
                    height={720}
                    loading="eager"
                    decoding="async"
                    className="block aspect-[4/3] w-full object-cover object-[center_20%]"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/3] flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-surface p-8 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-accent/40 bg-accent/15 font-display text-3xl font-bold text-ink-primary">
                    {initials}
                  </div>
                  <p className="m-0 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    Studio portrait coming soon
                  </p>
                </div>
              )}
            </div>

            {/* Bio, Specialties & Direct Booking */}
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-2xl border border-white/10 bg-surface p-6 sm:p-8">
                <h2 className="m-0 font-display text-2xl font-bold tracking-[-0.02em] text-ink-primary">
                  About {firstName}
                </h2>
                <p className="mt-3 mb-0 max-w-[65ch] text-base leading-relaxed text-ink-secondary">
                  {cleanPunctuation(artist.bio)}
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Specialties
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {artist.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className="rounded-full border border-white/25 bg-surface-raised px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-ink-primary"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/15 bg-surface p-6 sm:p-8">
                <h2 className="m-0 font-display text-2xl font-bold tracking-[-0.02em] text-ink-primary">
                  Book with {firstName}
                </h2>
                <p className="mt-2 mb-0 max-w-[65ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
                  Free consultation first. {firstName} will work with you on placement, size, and design before any ink goes down. A{" "}
                  <span className="font-mono text-ink-primary">
                    {formatUSD(DEPOSIT_MIN)}
                  </span>{" "}
                  {DEPOSIT_POLICY} deposit applies toward your final piece once scheduled.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={`/book?artist=${artist.slug}`} className="btn-primary">
                    <span>Book with {firstName}</span>
                    <ArrowRight size={16} weight="regular" aria-hidden="true" />
                  </Link>
                  <a
                    href={telLink()}
                    className="btn-secondary border-white/40 hover:border-white/60"
                  >
                    <Phone size={16} weight="regular" aria-hidden="true" />
                    <span>Call {SHOP.phone.display}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent work */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          {artistPieces.length === 0 ? (
            <div className="mx-auto max-w-2xl rounded-2xl border border-white/10 bg-surface p-8 text-center sm:p-10">
              <h2 className="m-0 font-display text-2xl font-bold tracking-[-0.02em] text-ink-primary sm:text-3xl">
                Recent work
              </h2>
              <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {firstName}&rsquo;s portfolio is being curated as new client sessions wrap. In the meantime, explore{" "}
                <Link
                  href="/portfolio"
                  className="font-semibold text-accent-text underline-offset-4 hover:underline"
                >
                  our studio portfolio
                </Link>{" "}
                for representative work.
              </p>
              <p className="mt-4 mb-0 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
                Photos clear with each client before publishing
              </p>
            </div>
          ) : (
            <>
              <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
                <h2 className="m-0 font-display text-2xl font-bold tracking-[-0.02em] text-ink-primary sm:text-3xl">
                  Recent work
                </h2>
                <Link
                  href="/portfolio"
                  className="btn-secondary border-white/40 px-5 py-2.5 text-xs hover:border-white/60"
                >
                  <span>See full portfolio</span>
                  <ArrowRight size={15} weight="regular" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {artistPieces.map((piece) => (
                  <PortfolioCard key={piece.id} piece={piece} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* JSON-LD: Person schema with valid canonical URL in sameAs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": `${SITE_URL}/artists/${artist.slug}#person`,
            name: artist.name,
            jobTitle: artist.role,
            worksFor: { "@id": `${SITE_URL}#business` },
            url: `${SITE_URL}/artists/${artist.slug}`,
            sameAs: instagramUrl ? [instagramUrl] : undefined,
            knowsAbout: artist.specialties,
            description: artist.bio,
          }),
        }}
      />
    </>
  );
}
