/**
 * FAQ - /faq.
 *
 * Uses native <details>/<summary> with #q1..#qN shareable permalink anchors
 * matching the FAQPage JSON-LD @ids, plus smooth CSS icon rotation.
 */

import Link from "next/link";
import { Plus } from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/PageHeader";
import { FAQS } from "@/data/faqs";
import {
  DEPOSIT_MIN,
  OG_IMAGE,
  POLICIES,
  SITE_URL,
} from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { cleanPunctuation, formatUSD } from "@/lib/utils";

const CLEAN_SLA = cleanPunctuation(POLICIES.responseSla);

export const metadata = buildMetadata({
  title: "FAQ",
  description: `Common questions about Bleeding Ink in Johnstown, PA: walk-ins, ${formatUSD(DEPOSIT_MIN)} deposit, 18+ age policy, aftercare, and coverups.`,
  path: "/faq",
  image: OG_IMAGE,
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/faq#page`,
  mainEntity: FAQS.map((f, i) => ({
    "@type": "Question",
    "@id": `${SITE_URL}/faq#q${i + 1}`,
    name: cleanPunctuation(f.question),
    acceptedAnswer: {
      "@type": "Answer",
      text: cleanPunctuation(f.answer),
    },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PageHeader
        eyebrow="FAQ"
        headline="Questions & Answers"
        description="Everything you might want to know before stopping by the studio."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ", href: "/faq" },
        ]}
      />

      <section className="bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              {FAQS.length} quick answers
            </h2>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
              If you do not see your question here, send us a message from the contact page and we will get back to you within {CLEAN_SLA}.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, i) => {
              const anchor = `q${i + 1}`;
              return (
                <details
                  key={anchor}
                  id={anchor}
                  className="faq-details group scroll-mt-24 rounded-2xl border border-white/10 bg-surface transition-colors hover:border-white/25 open:border-white/25"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-base font-semibold text-ink-primary sm:p-6 sm:text-lg">
                    <span>{cleanPunctuation(faq.question)}</span>
                    <Plus
                      size={18}
                      weight="regular"
                      aria-hidden="true"
                      className="faq-icon shrink-0 text-accent-text"
                    />
                  </summary>
                  <div className="border-t border-white/10 px-5 pt-4 pb-5 text-sm leading-relaxed text-ink-secondary sm:px-6 sm:pb-6 sm:text-base">
                    <p className="m-0 mb-3 max-w-[65ch]">
                      {cleanPunctuation(faq.answer)}
                    </p>
                    <a
                      href={`#${anchor}`}
                      className="font-mono text-xs font-medium text-accent-text no-underline transition-colors hover:text-ink-primary"
                    >
                      Permalink #{anchor}
                    </a>
                  </div>
                </details>
              );
            })}
          </div>

          {/* CTA strip */}
          <div className="mt-12 rounded-2xl border border-white/15 bg-surface p-8 text-center sm:p-10">
            <h3 className="m-0 font-display text-2xl font-bold tracking-[-0.02em] text-ink-primary sm:text-3xl">
              Still have questions?
            </h3>
            <p className="mx-auto mt-3 mb-0 max-w-[52ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
              Drop us a message and we will get back to you within {CLEAN_SLA}.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link href="/contact" className="btn-primary whitespace-nowrap">
                Contact Us
              </Link>
              <Link href="/book" className="btn-secondary whitespace-nowrap">
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
