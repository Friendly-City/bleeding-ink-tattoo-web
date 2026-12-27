/**
 * Guide detail page — /guides/[slug].
 *
 * Statically generates one evergreen article per entry in src/data/guides.ts,
 * with Article JSON-LD linked to ${SITE_URL}#business.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import Hero from "@/components/Hero";
import Breadcrumbs from "@/components/Breadcrumbs";
import TocList from "@/components/TocList";
import { GUIDES, SHOP_HOURS_SUMMARY, getGuide } from "@/data/guides";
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
  SITE_URL,
} from "@/lib/constants";
import { formatUSD, telLink } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide not found" };

  const base = buildMetadata({
    title: guide.metaTitle,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    image: guide.image,
    keywords: guide.keywords,
  });

  const articleUrl = `${SITE_URL}/guides/${guide.slug}`;
  return {
    ...base,
    openGraph: {
      type: "article",
      url: articleUrl,
      siteName: SHOP.name,
      title: guide.metaTitle,
      description: guide.description,
      publishedTime: guide.publishedDate,
      modifiedTime: guide.modifiedDate,
      images: [{ url: guide.image, width: 1200, height: 630, alt: guide.title }],
    },
  };
}

export default async function GuideArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);

  if (!guide) {
    notFound();
  }

  const otherGuides = GUIDES.filter((g) => g.slug !== guide.slug);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_URL}/guides/${guide.slug}#article`,
    headline: guide.title,
    description: guide.description,
    image: `${SITE_URL}${guide.image}`,
    datePublished: guide.publishedDate,
    dateModified: guide.modifiedDate,
    author: { "@id": `${SITE_URL}#business` },
    publisher: { "@id": `${SITE_URL}#business` },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/guides/${guide.slug}`,
    },
    url: `${SITE_URL}/guides/${guide.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <Hero
        variant="compact"
        eyebrow={guide.eyebrow}
        headline={guide.title}
        tagline={guide.excerpt}
        primaryCta={{ href: guide.cta.href, label: guide.cta.label }}
        secondaryCta={
          guide.cta.secondaryHref && guide.cta.secondaryLabel
            ? { href: guide.cta.secondaryHref, label: guide.cta.secondaryLabel }
            : undefined
        }
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
          { label: guide.title, href: `/guides/${guide.slug}` },
        ]}
      />

      {/* Article metadata + Table of contents */}
      <nav
        aria-label="Table of contents"
        style={{
          padding: "24px 20px 0",
          background: INK_BLACK,
          color: BONE_WHITE,
        }}
      >
        <div
          style={{
            maxWidth: 840,
            margin: "0 auto",
            background: "rgba(245, 241, 232, 0.05)",
            border: "1px solid rgba(245, 241, 232, 0.16)",
            padding: "22px 24px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              marginBottom: 16,
              paddingBottom: 14,
              borderBottom: "1px solid rgba(245, 241, 232, 0.12)",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            <span style={{ color: GOLD, fontWeight: 700 }}>{guide.readTime}</span>
            <span style={{ color: "rgba(245, 241, 232, 0.72)" }}>
              Updated <time dateTime={guide.modifiedDate}>{guide.modifiedDate}</time> · {SHOP.legal}
            </span>
          </div>

          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 18,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              margin: 0,
              marginBottom: 12,
              color: BLEED_RED_BRIGHT,
            }}
          >
            In this guide
          </h2>
          <TocList
            links={guide.sections.map((s) => ({
              href: `#${s.id}`,
              number: s.number,
              label: s.heading,
            }))}
          />
        </div>
      </nav>

      {/* Article sections */}
      <article style={{ padding: "40px 20px 80px", background: INK_BLACK, color: BONE_WHITE }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          {guide.sections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              style={{
                scrollMarginTop: 88,
                paddingTop: 40,
                paddingBottom: 40,
                borderTop: index === 0 ? "none" : "1px solid rgba(245, 241, 232, 0.12)",
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 16 }}>
                <span
                  aria-hidden="true"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 42,
                    color: BLEED_RED_BRIGHT,
                    lineHeight: 1,
                    flexShrink: 0,
                  }}
                >
                  {section.number}
                </span>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(26px, 4vw, 36px)",
                    margin: 0,
                    textTransform: "uppercase",
                    letterSpacing: "-0.01em",
                    lineHeight: 1.05,
                    color: BONE_WHITE,
                  }}
                >
                  {section.heading}
                </h2>
              </div>

              {section.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  style={{
                    fontSize: 16,
                    lineHeight: 1.75,
                    color: "rgba(245, 241, 232, 0.88)",
                    marginTop: 0,
                    marginBottom: 16,
                  }}
                >
                  {paragraph}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul
                  style={{
                    margin: "20px 0 0",
                    padding: 0,
                    listStyle: "none",
                    fontSize: 16,
                    lineHeight: 1.7,
                    color: BONE_WHITE,
                  }}
                >
                  {section.bullets.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      style={{
                        marginBottom: 12,
                        paddingLeft: 20,
                        position: "relative",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          left: 0,
                          top: 0,
                          color: BLEED_RED_BRIGHT,
                          fontWeight: 700,
                        }}
                      >
                        ▸
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>

      {/* Related pages + sibling guides */}
      <section style={{ background: BONE_WHITE, color: INK_BLACK, padding: "72px 24px" }}>
        <div style={{ maxWidth: 1040, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px, 4vw, 38px)",
              textTransform: "uppercase",
              letterSpacing: "-0.01em",
              margin: 0,
              marginBottom: 24,
            }}
          >
            Next steps at {SHOP.name}
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 20,
              marginBottom: 40,
            }}
          >
            {guide.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  padding: 22,
                  background: "#FFFFFF",
                  border: "1px solid rgba(10, 10, 10, 0.14)",
                  color: INK_BLACK,
                  textDecoration: "none",
                }}
              >
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    color: BLEED_RED,
                  }}
                >
                  {link.label} →
                </span>
                <span style={{ fontSize: 14, lineHeight: 1.55, color: ASH_GRAY }}>
                  {link.description}
                </span>
              </Link>
            ))}
          </div>

          <div style={{ borderTop: "1px solid rgba(10, 10, 10, 0.14)", paddingTop: 28 }}>
            <h3
              style={{
                fontSize: 12,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: BLEED_RED,
                margin: 0,
                marginBottom: 14,
              }}
            >
              More local guides
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {otherGuides.map((g) => (
                <Link
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  className="btn-secondary"
                  style={{ fontSize: 13, padding: "10px 18px" }}
                >
                  {g.title}
                </Link>
              ))}
              <Link
                href="/guides"
                className="btn-secondary"
                style={{ fontSize: 13, padding: "10px 18px" }}
              >
                All Guides
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{ padding: "72px 24px", background: INK_BLACK }}>
        <div
          style={{
            maxWidth: 860,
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
              fontSize: "clamp(32px, 5vw, 48px)",
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              lineHeight: 0.96,
              margin: 0,
              marginBottom: 14,
            }}
          >
            Ready to talk through your piece?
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
            Free consultations at {SHOP.address.mall} ({SHOP_HOURS_SUMMARY}). {formatUSD(DEPOSIT_MIN)}{" "}
            {DEPOSIT_POLICY} deposit only when you lock a session. {POLICIES.minAgeShort}.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
            <Link
              href={guide.cta.href}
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
              {guide.cta.label}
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
