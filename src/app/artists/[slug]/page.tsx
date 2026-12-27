/**
 * Artist detail page — /artists/[slug].
 *
 * Auto-generates one page per entry in src/data/artists.ts.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import Hero from "@/components/Hero";
import Breadcrumbs from "@/components/Breadcrumbs";
import PortfolioCard from "@/components/PortfolioCard";
import OptimizedPhoto from "@/components/OptimizedPhoto";
import { ARTISTS, getArtist } from "@/data/artists";
import { PORTFOLIO } from "@/data/portfolio";
import { BLEED_RED_BRIGHT, INK_BLACK, SHOP, SITE_URL } from "@/lib/constants";
import { telLink } from "@/lib/utils";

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
    title: `${artist.name} — ${artist.role}`,
    description: artist.bio,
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

  const instagramUrl = artist.instagram
    ? `https://www.instagram.com/${artist.instagram}/`
    : null;

  const artistPieces = PORTFOLIO.filter((p) => p.artist === artist.slug && p.imageUrl).slice(0, 4);

  return (
    <>
      <Hero
        variant="compact"
        eyebrow="Artist Profile"
        headline={artist.name}
        tagline={`${artist.role} · ${artist.joinedYear > 2024 ? `Joined ${artist.joinedYear}` : "Owner"}`}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Artists", href: "/artists" },
          { label: artist.name, href: `/artists/${artist.slug}` },
        ]}
      />

      <section style={{ padding: "48px 24px 80px" }}>
        <div
          style={{
            maxWidth: 1020,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 48,
            alignItems: "start",
          }}
        >
          {/* Bio + photo */}
          <div>
            {artist.photo && (
              <OptimizedPhoto
                src={artist.photo}
                alt={`${artist.name} inside the Bleeding Ink studio`}
                width={960}
                height={720}
                loading="lazy"
                decoding="async"
                style={{
                  display: "block",
                  width: "100%",
                  height: "auto",
                  marginBottom: 24,
                  border: `2px solid ${BLEED_RED_BRIGHT}`,
                }}
              />
            )}
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 32,
                textTransform: "uppercase",
                margin: 0,
                marginBottom: 16,
                letterSpacing: "-0.01em",
              }}
            >
              About
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.65, opacity: 0.88, margin: 0, marginBottom: 32 }}>
              {artist.bio}
            </p>
            {instagramUrl && (
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ fontSize: 14 }}
              >
                Instagram ↗
              </a>
            )}
          </div>

          {/* Specialties + booking CTA */}
          <div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 32,
                textTransform: "uppercase",
                margin: 0,
                marginBottom: 16,
                letterSpacing: "-0.01em",
              }}
            >
              Specialties
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 32 }}>
              {artist.specialties.map((s) => (
                <span
                  key={s}
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    padding: "8px 14px",
                    border: `2px solid ${BLEED_RED_BRIGHT}`,
                    color: BLEED_RED_BRIGHT,
                  }}
                >
                  {s}
                </span>
              ))}
            </div>

            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 32,
                textTransform: "uppercase",
                margin: 0,
                marginBottom: 16,
                letterSpacing: "-0.01em",
              }}
            >
              Book with {artist.name.split(" ")[0]}
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.6, opacity: 0.85, margin: 0, marginBottom: 24 }}>
              Free consultation first. {artist.name.split(" ")[0]} will work with you on placement, size, and design before any ink goes down.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href={`/book?artist=${artist.slug}`} className="btn-primary" style={{ fontSize: 14 }}>
                Book with {artist.name.split(" ")[0]}
              </Link>
              <a href={telLink()} className="btn-secondary-dark" style={{ fontSize: 14 }}>
                Call {SHOP.phone.display}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Recent work */}
      {artistPieces.length === 0 ? (
        <section style={{ padding: "60px 24px 80px", background: INK_BLACK, borderTop: "1px solid rgba(245, 241, 232, 0.1)" }}>
          <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 4vw, 38px)",
                textTransform: "uppercase",
                margin: 0,
                marginBottom: 16,
                letterSpacing: "-0.01em",
              }}
            >
              Recent work
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.6, opacity: 0.85, margin: 0, marginBottom: 20 }}>
              {artist.name.split(" ")[0]}&rsquo;s portfolio is being curated as new client sessions wrap.
              In the meantime, explore{" "}
              <Link href="/portfolio" style={{ color: BLEED_RED_BRIGHT, fontWeight: 700 }}>
                our studio portfolio
              </Link>{" "}
              for representative work.
            </p>
            <p
              style={{
                fontSize: 13,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                opacity: 0.65,
                margin: 0,
              }}
            >
              Photos clear with each client before publishing
            </p>
          </div>
        </section>
      ) : (
        <section style={{ padding: "60px 24px 80px", background: INK_BLACK, borderTop: "1px solid rgba(245, 241, 232, 0.1)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 16,
                marginBottom: 32,
              }}
            >
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(28px, 4vw, 38px)",
                  textTransform: "uppercase",
                  margin: 0,
                  letterSpacing: "-0.01em",
                }}
              >
                Recent work
              </h2>
              <Link href="/portfolio" className="btn-secondary-dark" style={{ fontSize: 13, padding: "10px 20px" }}>
                See full portfolio →
              </Link>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: 20,
              }}
            >
              {artistPieces.map((piece) => (
                <PortfolioCard key={piece.id} piece={piece} />
              ))}
            </div>
          </div>
        </section>
      )}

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
