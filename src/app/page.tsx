/**
 * Home — /
 *
 * One-page overview linking into every primary flow:
 *   1. Hero (above-the-fold headline + dual CTAs)
 *   2. Intro strip + $65 deposit (LIGHT)
 *   3. Artists preview (LIGHT)
 *   4. Recent work (DARK, verified @ibleedink_600 photos)
 *   5. Services preview (LIGHT)
 *   6. Reviews (DARK, honestly disclosed demo)
 *   7. Instagram feed (DARK, real posts + direct reel links)
 *   8. CTA strip (BLEED_RED)
 *   9. Location + Map (LIGHT)
 */

import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import {
  SHOP,
  BLEED_RED,
  BLEED_RED_BRIGHT,
  BONE_WHITE,
  INK_BLACK,
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  OG_IMAGE,
  SITE_DESCRIPTION,
} from "@/lib/constants";
import Hero from "@/components/Hero";
import Reviews from "@/components/Reviews";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import InstagramFeed from "@/components/InstagramFeed";
import PortfolioCard from "@/components/PortfolioCard";
import { ARTISTS } from "@/data/artists";
import { SERVICES } from "@/data/services";
import { PORTFOLIO } from "@/data/portfolio";
import { mapsEmbedUrl, mapsLink, formatUSD, telLink } from "@/lib/utils";

export const metadata = buildMetadata({
  title: `${SHOP.name} — Custom Tattoos in Johnstown, PA`,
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

export default function HomePage() {
  const featured = PORTFOLIO.filter((p) => p.artist === "isiah-jackson").slice(0, 4);

  return (
    <>
      <Hero
        variant="home"
        eyebrow={SHOP.legal}
        headline="INK. NOT APOLOGIES."
        tagline={`${SHOP.tagline} ${SHOP.taglineExtended}`}
        primaryCta={{ href: "/book", label: "Book Free Consultation" }}
        secondaryCta={{ href: "/portfolio", label: "View Our Work" }}
      />

      {/* === 2. Intro strip — LIGHT bg === */}
      <section style={{ background: BONE_WHITE, color: INK_BLACK, padding: "72px 24px 48px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", textAlign: "center" }}>
          <p
            style={{
              fontFamily: "var(--font-marker)",
              fontSize: 24,
              color: BLEED_RED,
              marginTop: 0,
              marginBottom: 20,
            }}
          >
            {SHOP.tagline}
          </p>
          <p style={{ fontSize: 18, lineHeight: 1.65, margin: 0, opacity: 0.85 }}>
            Custom pieces, coverups, and color work inside the {SHOP.address.mall}. Walk in for a free consultation, or book ahead for custom work.{" "}
            <strong style={{ color: BLEED_RED }}>
              {formatUSD(DEPOSIT_MIN)} {DEPOSIT_POLICY} deposit
            </strong>{" "}
            secures your appointment and goes toward your final tattoo.
          </p>
        </div>
      </section>

      {/* === 3. Artists preview — LIGHT bg === */}
      <section style={{ background: BONE_WHITE, color: INK_BLACK, padding: "48px 24px 80px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 40 }}>
            <SectionHeading
              surface="light"
              eyebrow="The Team"
              heading="Artists"
              body="Two artists, distinct perspectives. Pick the one who fits your idea, or walk in for a free consultation and we'll match you."
            />
            <Link
              href="/artists"
              style={{
                fontSize: 13,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                color: BLEED_RED,
                textDecoration: "none",
              }}
            >
              See all artists →
            </Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {ARTISTS.map((artist) => (
              <Link
                key={artist.slug}
                href={`/artists/${artist.slug}`}
                className="card"
                style={{
                  background: BONE_WHITE,
                  border: "1px solid rgba(10, 10, 10, 0.1)",
                  padding: 28,
                  color: INK_BLACK,
                  textDecoration: "none",
                  display: "flex",
                  gap: 20,
                  alignItems: "center",
                }}
              >
                {artist.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={artist.photo}
                    alt={`${artist.name} in the studio`}
                    width={72}
                    height={72}
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: 36,
                      objectFit: "cover",
                      objectPosition: "center 20%",
                      flexShrink: 0,
                      border: `2px solid ${BLEED_RED}`,
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: 36,
                      background: BLEED_RED,
                      color: BONE_WHITE,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-display)",
                      fontSize: 24,
                      flexShrink: 0,
                    }}
                  >
                    {artist.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                )}
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 24,
                      textTransform: "uppercase",
                      margin: 0,
                      marginBottom: 4,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {artist.name}
                  </h3>
                  <div style={{ fontSize: 12, fontWeight: 700, color: BLEED_RED, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    {artist.role}
                  </div>
                  <div style={{ fontSize: 14, lineHeight: 1.5, opacity: 0.85 }}>
                    {artist.specialties.slice(0, 4).join(" · ")}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* === 4. Recent work — DARK bg === */}
      {featured.length > 0 && (
        <section style={{ padding: "72px 24px 80px" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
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
              <div>
                <span
                  style={{
                    display: "inline-block",
                    fontFamily: "var(--font-marker)",
                    fontSize: 15,
                    color: BLEED_RED_BRIGHT,
                    marginBottom: 8,
                  }}
                >
                  Fresh ink
                </span>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(32px, 4vw, 48px)",
                    textTransform: "uppercase",
                    margin: 0,
                    letterSpacing: "-0.01em",
                  }}
                >
                  Recent work
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="btn-secondary-dark"
                style={{ fontSize: 13, padding: "10px 20px" }}
              >
                See full portfolio →
              </Link>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: 20,
              }}
            >
              {featured.map((piece) => (
                <PortfolioCard key={piece.id} piece={piece} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* === 5. Services preview — LIGHT bg === */}
      <section style={{ background: BONE_WHITE, color: INK_BLACK, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 48 }}>
            <SectionHeading
              surface="light"
              eyebrow="What We Do"
              heading="Services"
              body="Custom work, coverups, color, and free consultations. Every piece starts with a real conversation."
            />
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
              <Link
                href="/pricing"
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: BLEED_RED,
                  textDecoration: "none",
                }}
              >
                View pricing →
              </Link>
              <Link
                href="/services"
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: BLEED_RED,
                  textDecoration: "none",
                }}
              >
                See all services →
              </Link>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {SERVICES.slice(0, 3).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* === 6. Reviews — DARK bg === */}
      <section style={{ padding: "80px 24px", borderTop: "1px solid rgba(245, 241, 232, 0.08)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <Reviews />
        </div>
      </section>

      {/* === 7. Instagram feed — DARK bg === */}
      <section style={{ padding: "80px 24px", borderTop: "1px solid rgba(245, 241, 232, 0.08)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <InstagramFeed />
        </div>
      </section>

      {/* === 8. CTA strip — BLEED_RED bg === */}
      <section
        style={{
          background: BLEED_RED,
          color: BONE_WHITE,
          padding: "60px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <p style={{ fontSize: 18, opacity: 0.95, margin: 0, marginBottom: 24 }}>
            Ready to talk about your piece? Free consultation, no obligation.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
            <Link
              href="/book"
              style={{
                display: "inline-block",
                padding: "16px 32px",
                background: BONE_WHITE,
                color: BLEED_RED,
                fontWeight: 700,
                textTransform: "uppercase",
                textDecoration: "none",
                fontSize: 15,
                letterSpacing: "0.02em",
              }}
            >
              Book a Session
            </Link>
            <Link
              href="/contact"
              style={{
                display: "inline-block",
                padding: "16px 32px",
                background: "transparent",
                color: BONE_WHITE,
                border: `2px solid ${BONE_WHITE}`,
                fontWeight: 700,
                textTransform: "uppercase",
                textDecoration: "none",
                fontSize: 15,
                letterSpacing: "0.02em",
              }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* === 9. Location — LIGHT bg === */}
      <section style={{ background: BONE_WHITE, color: INK_BLACK, padding: "80px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 48,
              alignItems: "start",
            }}
          >
            <div>
              <SectionHeading surface="light" eyebrow="Find Us" heading="Visit the Shop" />
              <div style={{ fontSize: 16, lineHeight: 1.8 }}>
                <div style={{ fontWeight: 700, marginBottom: 8 }}>{SHOP.address.mall}</div>
                <div>{SHOP.address.street}{SHOP.address.suite ? `, ${SHOP.address.suite}` : ""}</div>
                <div>{SHOP.address.city}, {SHOP.address.state} {SHOP.address.zip}</div>
                <div style={{ marginTop: 16, fontSize: 24, fontWeight: 700, color: BLEED_RED }}>
                  <a
                    href={telLink()}
                    style={{ color: "inherit", textDecoration: "none" }}
                    aria-label={`Call Bleeding Ink at ${SHOP.phone.display}`}
                  >
                    {SHOP.phone.display}
                  </a>
                </div>
              </div>
              <div style={{ marginTop: 24 }}>
                <a
                  href={mapsLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ fontSize: 14 }}
                >
                  Get Directions
                </a>
              </div>
            </div>
            <div>
              <iframe
                src={mapsEmbedUrl()}
                width="100%"
                height="260"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map showing ${SHOP.address.mall} location`}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
