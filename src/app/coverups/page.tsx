/**
 * Coverups - /coverups local-SEO landing page & interactive readiness checker.
 *
 * Showcases Isiah Jackson's verified coverup pieces via PortfolioCard
 * (WebP via OptimizedPhoto), interactive CoverupReadinessChecker handing off
 * to /book?service=coverups, 4-pillar process, and coverup-specific FAQPage JSON-LD.
 */

import Link from "next/link";
import { ArrowRight, Phone, Plus } from "@phosphor-icons/react/dist/ssr";
import CoverupReadinessChecker from "@/components/CoverupReadinessChecker";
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
  SITE_URL,
} from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { cleanPunctuation, formatUSD, telLink } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Coverup Tattoos in Johnstown, PA",
  description: `Custom tattoo coverups and reworks inside ${SHOP.address.mall}, ${SHOP.address.city}, ${SHOP.address.state}. Free consultation, honest laser-lightening advice, and ${formatUSD(DEPOSIT_MIN)} ${DEPOSIT_POLICY} deposit when you book.`,
  path: "/coverups",
  image: "/og/services.png",
  keywords: [
    "coverup tattoo johnstown pa",
    "tattoo coverup specialist johnstown",
    "cover up old tattoo cambria county",
    "tattoo rework johnstown galleria",
    "coverup consultation johnstown pa",
    "bleeding ink coverups",
  ],
});

const COVERUP_PILLARS = [
  {
    step: "01",
    title: "Scale 2-3x",
    body: "Clean coverups need room to breathe. Expanding two to three times wider than the old piece lets fresh focal points and open contrast pull attention away from the ink underneath.",
  },
  {
    step: "02",
    title: "Tone & Density",
    body: "Solid black ink cannot be erased with pale or skin-tone pigment. Rich blacks, deep crimsons, cool blues, or heavy greywash shadow packing are what actually conceal old lines.",
  },
  {
    step: "03",
    title: "Flow With Old Lines",
    body: "Instead of fighting every existing line head-on, we anchor heavy textures, petals, feathers, shadows, or architectural detail directly into the contours you already have.",
  },
  {
    step: "04",
    title: "Honest Laser Call",
    body: "If your old tattoo is too solid or scarred to cover cleanly today, we will say so straight up. One to three laser-lightening sessions often unlock far better designs than forcing dark ink.",
  },
] as const;

const COVERUP_SERVICE = getService("coverups");
const COVERUP_PRICE_TEXT = COVERUP_SERVICE?.startingPrice
  ? `Coverups start at ${COVERUP_SERVICE.startingPrice.replace(/^From\s+/i, "")} for smaller reworks`
  : "Coverups are quoted individually for smaller or larger reworks";
const CLEAN_HOURS = cleanPunctuation(SHOP_HOURS_SUMMARY);
const CLEAN_SLA = cleanPunctuation(POLICIES.responseSla);

const COVERUP_FAQS = [
  {
    question: "How do I start a coverup consultation?",
    answer: `Use our booking form with the coverup option checked, upload a straight-on daylight photo of your existing tattoo, or walk into ${SHOP.address.mall} during shop hours (${CLEAN_HOURS}). Consultations are free and we reply within ${CLEAN_SLA}.`,
  },
  {
    question: "How much does a coverup tattoo cost?",
    answer: `${COVERUP_PRICE_TEXT}, with final quotes always given in person at your free consultation based on size, darkness, and detail. Once you lock in a date, the deposit is ${formatUSD(DEPOSIT_MIN)} (${DEPOSIT_POLICY}) and applies directly toward your final tattoo price.`,
  },
  {
    question: "Can you cover solid black ink without laser removal?",
    answer:
      "Sometimes, especially if you are open to going 2-3x larger with heavy black-and-grey realism or dark saturated color. If you want to stay small or choose a lighter design, 1-3 laser lightening sessions usually give a much cleaner result. We will give you an honest answer free before any ink goes down.",
  },
  {
    question: "What photo should I send for my coverup consult?",
    answer:
      "Take a crisp, straight-on photo in natural daylight with no flash or filters. Step back slightly so we can see the surrounding skin too, which helps us plan flow, scale, and placement before you even sit in the chair.",
  },
  {
    question: "Are there age, ID, or reschedule rules for coverups?",
    answer: `Yes: ${POLICIES.minAge}. Valid government-issued photo ID is required at every session. If you need to move a booked coverup appointment, give us at least ${POLICIES.rescheduleNoticeHours} hours notice and we will transfer your ${formatUSD(DEPOSIT_MIN)} deposit one time.`,
  },
] as const;

const coverupFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/coverups#faq`,
  mainEntity: COVERUP_FAQS.map((f, i) => ({
    "@type": "Question",
    "@id": `${SITE_URL}/coverups#q${i + 1}`,
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer,
    },
  })),
};

export default function CoverupsPage() {
  const coverupPieces = PORTFOLIO.filter(
    (piece) => piece.style === "Coverup" && piece.artist === "isiah-jackson"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(coverupFaqJsonLd) }}
      />

      <PageHeader
        eyebrow="Johnstown, PA · Specialty"
        headline="Coverup Tattoos"
        description="Honest planning, heavy contrast, and fresh work that hides old ink for good."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Coverups", href: "/coverups" },
        ]}
        actions={
          <>
            <Link href="/book?service=coverups" className="btn-primary">
              <span>Book Free Coverup Consult</span>
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
            <a
              href="#readiness-checker"
              className="btn-secondary border-white/40 hover:border-white/60"
            >
              Check Readiness
            </a>
          </>
        }
      />

      {/* Verified Isiah coverup gallery */}
      <section className="bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h2 className="m-0 font-display text-2xl font-bold tracking-[-0.02em] text-ink-primary sm:text-3xl">
              Real coverups by Isiah Jackson
            </h2>
            <p className="mt-2 mb-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Recent coverup and rework pieces tattooed right here at {SHOP.address.mall} in{" "}
              {SHOP.address.city}, {SHOP.address.state}.
            </p>
          </div>

          <div className="grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
            {coverupPieces.map((piece) => (
              <PortfolioCard key={piece.id} piece={piece} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text no-underline transition-colors hover:text-ink-primary"
            >
              <span>Explore full portfolio</span>
              <ArrowRight size={15} weight="regular" aria-hidden="true" />
            </Link>
            <Link
              href="/artists/isiah-jackson"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-primary no-underline transition-colors hover:text-accent-text"
            >
              <span>Meet Isiah Jackson</span>
              <ArrowRight size={15} weight="regular" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive readiness checker */}
      <section
        id="readiness-checker"
        className="scroll-mt-24 border-t border-white/10 bg-canvas py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              Is your tattoo ready for a coverup?
            </h2>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Answer four quick questions for an honest gut check on scale, density, and laser options, then send your photo straight to our consultation form.
            </p>
          </div>

          <CoverupReadinessChecker />
        </div>
      </section>

      {/* 4-pillar realistic coverup process */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              4 rules for a clean coverup
            </h2>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Great coverups are not stickers placed over old ink. These four fundamentals decide whether a piece disappears cleanly and still looks sharp years later.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COVERUP_PILLARS.map((pillar) => (
              <div
                key={pillar.step}
                className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-surface p-6"
              >
                <div className="font-mono text-sm font-semibold text-accent-text">
                  {pillar.step}
                </div>
                <h3 className="m-0 font-display text-xl font-bold tracking-[-0.01em] text-ink-primary">
                  {pillar.title}
                </h3>
                <p className="m-0 text-sm leading-relaxed text-ink-secondary">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverup-specific FAQ */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              Honest coverup answers
            </h2>
            <p className="mt-2 mb-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Everything local clients ask before bringing an old piece into {SHOP.address.mall}.
            </p>
          </div>

          <div className="space-y-3">
            {COVERUP_FAQS.map((faq, i) => {
              const anchor = `q${i + 1}`;
              return (
                <details
                  key={anchor}
                  id={anchor}
                  className="faq-details scroll-mt-24 rounded-2xl border border-white/10 bg-surface transition-colors hover:border-white/25"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-base font-semibold text-ink-primary sm:p-6 sm:text-lg">
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 bg-surface-raised text-accent-text"
                    >
                      <Plus size={16} weight="bold" className="faq-icon" />
                    </span>
                  </summary>
                  <div className="border-t border-white/10 px-5 pt-4 pb-5 text-sm leading-relaxed text-ink-secondary sm:px-6 sm:pb-6 sm:text-base">
                    <p className="mt-0 mb-3">{cleanPunctuation(faq.answer)}</p>
                    <a
                      href={`#${anchor}`}
                      className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-accent-text no-underline hover:underline"
                    >
                      Permalink #{anchor}
                    </a>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom booking CTA */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/15 bg-surface p-8 text-center sm:p-12">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] leading-[1.06] text-ink-primary sm:text-4xl">
              Ready to cover old ink?
            </h2>
            <p className="mx-auto mt-4 max-w-[58ch] text-base leading-relaxed text-ink-secondary">
              Free consultations at {SHOP.address.mall}, {SHOP.address.city}{" "}
              {SHOP.address.state}.{" "}
              <span className="font-mono text-ink-primary">
                {formatUSD(DEPOSIT_MIN)}
              </span>{" "}
              {DEPOSIT_POLICY} deposit only when you lock your session.{" "}
              {POLICIES.minAgeShort}.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/book?service=coverups" className="btn-primary">
                <span>Start Coverup Consultation</span>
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
      </section>
    </>
  );
}
