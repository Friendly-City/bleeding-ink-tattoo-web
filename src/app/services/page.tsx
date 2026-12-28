/**
 * Services - /services.
 *
 * Lists all 4 core services with unified OfferCatalog JSON-LD linked to
 * root layout's canonical #business entity.
 */

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/PageHeader";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES } from "@/data/services";
import {
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  POLICIES,
  SITE_URL,
} from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { cleanPunctuation, formatUSD } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Services & Pricing",
  description:
    "Custom tattoos, coverups, color work, and free consultations at Bleeding Ink in Johnstown, PA. Walk-ins welcome. Starting prices shown; final quotes given at the free consultation.",
  path: "/services",
  image: "/og/services.png",
  keywords: [
    "tattoo services johnstown pa",
    "custom tattoo starting prices",
    "coverup tattoo johnstown",
    "color tattoo johnstown",
    "free tattoo consultation johnstown",
  ],
});

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  "@id": `${SITE_URL}/services#catalog`,
  name: "Bleeding Ink Tattoo Services",
  provider: { "@id": `${SITE_URL}#business` },
  itemListElement: SERVICES.map((s) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: s.name,
      description: s.shortDescription,
      url: `${SITE_URL}/services#${s.slug}`,
      provider: { "@id": `${SITE_URL}#business` },
    },
    ...(s.startingPrice && {
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "USD",
        description: s.startingPrice,
      },
    }),
  })),
} as const;

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />

      <PageHeader
        eyebrow="Services"
        headline="Services"
        description="Custom work, coverups, color. Every piece starts with a free conversation."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
      />

      <section className="bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h2 className="m-0 font-display text-2xl font-bold tracking-[-0.02em] text-ink-primary sm:text-3xl">
              {SERVICES.length} core services
            </h2>
            <p className="mt-2 mb-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
              From coverups to saturated color work, bring a reference photo, a rough sketch, or an idea and we will map it out together. Starting prices are shown below; final quotes are given at your free consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {SERVICES.map((service) => (
              <div key={service.slug} id={service.slug} className="flex">
                <ServiceCard service={service} />
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/15 bg-surface p-6 sm:flex-row sm:items-center sm:p-7">
            <p className="m-0 max-w-[60ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
              Planning a coverup? Check scale, ink density, and honest laser-lightening guidance before you book.
            </p>
            <Link
              href="/coverups"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent-text no-underline transition-colors hover:text-ink-primary"
            >
              <span>Coverup guide &amp; readiness checker</span>
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing posture */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              Free quote, {formatUSD(DEPOSIT_MIN)} to book
            </h2>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {cleanPunctuation(POLICIES.pricingPosture)}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-accent/40 bg-surface p-6">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                Deposit
              </div>
              <div className="mt-2 font-mono text-3xl font-bold leading-none text-ink-primary sm:text-4xl">
                {formatUSD(DEPOSIT_MIN)}
              </div>
              <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary">
                {DEPOSIT_POLICY}. Comes off your final tattoo price.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-surface p-6">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Consultation
              </div>
              <div className="mt-2 font-display text-3xl font-bold leading-none text-ink-primary sm:text-4xl">
                Free
              </div>
              <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary">
                Walk in or book ahead. No obligation.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-surface p-6">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Final Quote
              </div>
              <div className="mt-2 font-display text-3xl font-bold leading-none text-ink-primary sm:text-4xl">
                By piece
              </div>
              <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary">
                Depends on size and detail. Confirmed upfront.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text no-underline transition-colors hover:text-ink-primary"
            >
              <span>Read full pricing breakdown &amp; FAQs</span>
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/10 bg-surface p-8 text-center sm:p-12">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              Ready to talk about your piece?
            </h2>
            <p className="mx-auto mt-3 max-w-[56ch] text-base leading-relaxed text-ink-secondary">
              Free consultation, no obligation. Share your placement and ideas or drop by during shop hours.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link href="/book" className="btn-primary">
                <span>Book a Session</span>
                <ArrowRight size={16} weight="regular" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="btn-secondary border-white/40 hover:border-white/60"
              >
                Send a Message
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
