/**
 * Guides hub - /guides.
 *
 * Evergreen local SEO guides for Johnstown & Cambria County clients:
 * first tattoos, coverups, and honest tattoo pricing.
 */

import Link from "next/link";
import { ArrowRight, BookOpen, Phone } from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/PageHeader";
import { GUIDES, SHOP_HOURS_SUMMARY } from "@/data/guides";
import {
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  OG_IMAGE,
  POLICIES,
  SHOP,
} from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { cleanPunctuation, formatUSD, telLink } from "@/lib/utils";

const HOURS_TEXT = cleanPunctuation(SHOP_HOURS_SUMMARY);

export const metadata = buildMetadata({
  title: "Johnstown Tattoo Guides",
  description: `Honest local tattoo guides from ${SHOP.name} inside ${SHOP.address.mall}, ${SHOP.address.city}, ${SHOP.address.state}: first tattoo prep, coverup planning, and piece-based pricing with ${formatUSD(DEPOSIT_MIN)} ${DEPOSIT_POLICY} deposits.`,
  path: "/guides",
  image: OG_IMAGE,
  keywords: [
    "johnstown tattoo guide",
    "first tattoo johnstown pa",
    "tattoo coverup guide johnstown",
    "tattoo pricing johnstown pa",
    "cambria county tattoo tips",
    "bleeding ink guides",
  ],
});

const RESOURCE_LINKS = [
  {
    href: "/coverups",
    label: "Coverups & Readiness Checker",
    description: "Run a quick 4-question gut check before booking a coverup consult.",
  },
  {
    href: "/aftercare",
    label: "Aftercare Tracker & Care Sheet",
    description: "Step-by-step healing timeline with a printable shop sheet.",
  },
  {
    href: "/pricing",
    label: "Starting Prices",
    description: `Free consultations, transparent starting floors, and ${formatUSD(DEPOSIT_MIN)} deposit terms.`,
  },
  {
    href: "/portfolio",
    label: "Studio Portfolio",
    description: "Representative black & grey, color, and coverup pieces by our team.",
  },
];

export default function GuidesHubPage() {
  return (
    <>
      <PageHeader
        eyebrow="TATTOO GUIDES"
        headline="Johnstown Tattoo Guides"
        description={`Straight answers on your first sit, coverups, and piece-based pricing directly from ${SHOP.address.mall}.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
        ]}
        actions={
          <>
            <Link href="/book" className="btn-primary whitespace-nowrap">
              Book Free Consultation
            </Link>
            <Link href="/portfolio" className="btn-secondary whitespace-nowrap">
              See Portfolio
            </Link>
          </>
        }
      />

      {/* Asymmetric obsidian article index */}
      <section className="bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              Plan before you sit
            </h2>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Written for real local clients around {SHOP.address.city}, Richland, Westmont, and Windber, with zero guesswork and zero hidden rules.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {GUIDES.map((guide, index) => {
              const num = String(index + 1).padStart(2, "0");
              const isLead = index === 0;
              return (
                <article
                  key={guide.slug}
                  className={`group flex flex-col justify-between rounded-2xl border border-white/10 bg-surface p-7 transition-colors hover:border-white/25 sm:p-8 ${
                    isLead ? "lg:col-span-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10" : "lg:col-span-6"
                  }`}
                >
                  <div className={isLead ? "lg:col-span-7" : ""}>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                      <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-wider text-accent-text">
                        <BookOpen size={14} weight="regular" aria-hidden="true" />
                        <span>Guide {num}</span>
                      </span>
                      <span className="text-ink-muted">{guide.readTime}</span>
                    </div>

                    <h3
                      className={`m-0 font-display font-bold tracking-[-0.02em] leading-[1.08] text-ink-primary ${
                        isLead ? "text-2xl sm:text-4xl" : "text-2xl sm:text-3xl"
                      }`}
                    >
                      <Link
                        href={`/guides/${guide.slug}`}
                        className="text-ink-primary no-underline transition-colors group-hover:text-accent-text"
                      >
                        {cleanPunctuation(guide.title)}
                      </Link>
                    </h3>

                    <p className="mt-3 mb-0 max-w-[60ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
                      {cleanPunctuation(guide.excerpt)}
                    </p>
                  </div>

                  <div
                    className={`mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5 ${
                      isLead
                        ? "lg:col-span-5 lg:mt-0 lg:flex-col lg:items-start lg:justify-center lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
                        : ""
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="font-mono text-xs text-ink-muted">
                        {guide.sections.length} sections
                      </div>
                      {isLead && (
                        <div className="text-sm text-ink-secondary">
                          {cleanPunctuation(guide.eyebrow)}
                        </div>
                      )}
                    </div>

                    <Link
                      href={`/guides/${guide.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text no-underline transition-colors hover:text-ink-primary"
                    >
                      <span>Read guide</span>
                      <ArrowRight size={15} weight="regular" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cross-links to shop tools & pages */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              Tools &amp; shop pages
            </h2>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Jump straight to the interactive pages and policies referenced inside these guides.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RESOURCE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-surface p-6 no-underline transition-colors hover:border-white/25"
              >
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 font-display text-lg font-bold tracking-[-0.01em] text-ink-primary transition-colors group-hover:text-accent-text">
                    <span>{item.label}</span>
                  </span>
                  <p className="m-0 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent-text">
                  <span>Explore</span>
                  <ArrowRight size={14} weight="regular" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/15 bg-surface p-8 text-center sm:p-10">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              Have a question we missed?
            </h2>
            <p className="mx-auto mt-3 mb-0 max-w-[56ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
              Walk into {SHOP.address.mall} ({HOURS_TEXT}) for a free consultation, or lock your session with a{" "}
              {formatUSD(DEPOSIT_MIN)} {DEPOSIT_POLICY} deposit. {POLICIES.minAgeShort}.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link href="/book" className="btn-primary whitespace-nowrap">
                Book Free Consultation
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
