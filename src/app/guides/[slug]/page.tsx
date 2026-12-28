/**
 * Guide detail page - /guides/[slug].
 *
 * Statically generates one evergreen article per entry in src/data/guides.ts,
 * with Article JSON-LD linked to ${SITE_URL}#business, readable 65ch prose, and
 * a sticky desktop TOC sidebar.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Phone } from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/PageHeader";
import TocList from "@/components/TocList";
import { GUIDES, SHOP_HOURS_SUMMARY, getGuide } from "@/data/guides";
import {
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  POLICIES,
  SHOP,
  SITE_URL,
} from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { cleanPunctuation, formatUSD, telLink } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const HOURS_TEXT = cleanPunctuation(SHOP_HOURS_SUMMARY);

export async function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide not found" };

  const cleanMetaTitle = cleanPunctuation(guide.metaTitle);
  const cleanDescription = cleanPunctuation(guide.description);

  const base = buildMetadata({
    title: cleanMetaTitle,
    description: cleanDescription,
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
      title: cleanMetaTitle,
      description: cleanDescription,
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
  const tocLinks = guide.sections.map((s) => ({
    href: `#${s.id}`,
    number: s.number,
    label: cleanPunctuation(s.heading),
  }));

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_URL}/guides/${guide.slug}#article`,
    headline: guide.title,
    description: cleanPunctuation(guide.description),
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

      <PageHeader
        eyebrow={cleanPunctuation(guide.eyebrow)}
        headline={cleanPunctuation(guide.title)}
        description={cleanPunctuation(guide.excerpt)}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
          { label: cleanPunctuation(guide.title), href: `/guides/${guide.slug}` },
        ]}
        actions={
          <>
            <Link href={guide.cta.href} className="btn-primary whitespace-nowrap">
              {guide.cta.label}
            </Link>
            {guide.cta.secondaryHref && guide.cta.secondaryLabel && (
              <Link
                href={guide.cta.secondaryHref}
                className="btn-secondary whitespace-nowrap"
              >
                {guide.cta.secondaryLabel}
              </Link>
            )}
          </>
        }
      />

      {/* Article layout: 65ch prose + sticky desktop TOC sidebar */}
      <section className="bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
            {/* Main prose column */}
            <div className="min-w-0">
              {/* Mobile & tablet TOC */}
              <nav
                aria-label="Table of contents"
                className="mb-10 rounded-2xl border border-white/10 bg-surface p-5 lg:hidden"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 font-mono text-xs">
                  <span className="font-semibold text-accent-text">{guide.readTime}</span>
                  <span className="text-ink-muted">
                    Updated <time dateTime={guide.modifiedDate}>{guide.modifiedDate}</time>
                  </span>
                </div>
                <h2 className="mt-0 mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  In this guide
                </h2>
                <TocList links={tocLinks} />
              </nav>

              <article className="max-w-[65ch]">
                {guide.sections.map((section, index) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className={`scroll-mt-24 py-8 sm:py-10 ${
                      index === 0 ? "pt-0" : "border-t border-white/10"
                    }`}
                  >
                    <div className="mb-4 flex items-baseline gap-4">
                      <span
                        aria-hidden="true"
                        className="shrink-0 font-mono text-2xl font-bold leading-none text-accent-text sm:text-3xl"
                      >
                        {section.number}
                      </span>
                      <h2 className="m-0 font-display text-2xl font-bold tracking-[-0.02em] leading-[1.12] text-ink-primary sm:text-3xl">
                        {cleanPunctuation(section.heading)}
                      </h2>
                    </div>

                    <div className="space-y-4">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p
                          key={pIdx}
                          className="m-0 text-base leading-relaxed text-ink-secondary"
                        >
                          {cleanPunctuation(paragraph)}
                        </p>
                      ))}
                    </div>

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="mt-5 mb-0 list-none space-y-3 p-0 text-base leading-relaxed text-ink-primary">
                        {section.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-3">
                            <Check
                              size={17}
                              weight="regular"
                              aria-hidden="true"
                              className="mt-1 shrink-0 text-accent-text"
                            />
                            <span className="text-ink-secondary">
                              {cleanPunctuation(bullet)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </article>
            </div>

            {/* Sticky desktop TOC sidebar */}
            <aside
              aria-label="Guide table of contents"
              className="hidden lg:sticky lg:top-24 lg:block"
            >
              <div className="rounded-2xl border border-white/10 bg-surface p-6">
                <div className="mb-4 flex flex-col gap-1 border-b border-white/10 pb-4 font-mono text-xs">
                  <span className="font-semibold text-accent-text">{guide.readTime}</span>
                  <span className="text-ink-muted">
                    Updated <time dateTime={guide.modifiedDate}>{guide.modifiedDate}</time>
                    {" / "}
                    {SHOP.legal}
                  </span>
                </div>

                <h2 className="mt-0 mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  In this guide
                </h2>

                <TocList links={tocLinks} columns={1} />

                <div className="mt-6 border-t border-white/10 pt-5">
                  <Link href={guide.cta.href} className="btn-primary w-full whitespace-nowrap">
                    {guide.cta.label}
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related pages + sibling guides */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <h2 className="m-0 mb-8 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
            Next steps at {SHOP.name}
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guide.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-surface p-6 no-underline transition-colors hover:border-white/25"
              >
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 font-display text-lg font-bold tracking-[-0.01em] text-ink-primary transition-colors group-hover:text-accent-text">
                    <span>{link.label}</span>
                  </span>
                  <p className="m-0 text-sm leading-relaxed text-ink-secondary">
                    {cleanPunctuation(link.description)}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent-text">
                  <span>Open</span>
                  <ArrowRight size={14} weight="regular" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-12 border-t border-white/10 pt-8">
            <h3 className="m-0 mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              More local guides
            </h3>
            <div className="flex flex-wrap gap-3">
              {otherGuides.map((g) => (
                <Link
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  className="btn-secondary max-w-full whitespace-normal text-center leading-snug px-4 py-2 text-xs"
                >
                  {g.title}
                </Link>
              ))}
              <Link href="/guides" className="btn-ghost whitespace-nowrap px-4 py-2 text-xs">
                All Guides
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/15 bg-surface p-8 text-center sm:p-10">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              Ready to talk through your piece?
            </h2>
            <p className="mx-auto mt-3 mb-0 max-w-[56ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
              Free consultations at {SHOP.address.mall} ({HOURS_TEXT}). {formatUSD(DEPOSIT_MIN)}{" "}
              {DEPOSIT_POLICY} deposit only when you lock a session. {POLICIES.minAgeShort}.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link href={guide.cta.href} className="btn-primary whitespace-nowrap">
                {guide.cta.label}
              </Link>
              <a href={telLink()} className="btn-secondary whitespace-nowrap">
                <Phone size={16} weight="regular" aria-hidden="true" />
                <span>Call {SHOP.phone.display}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
