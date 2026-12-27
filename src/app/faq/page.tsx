/**
 * FAQ — /faq.
 *
 * Uses native <details>/<summary> with #q1..#qN shareable permalink anchors
 * matching the FAQPage JSON-LD @ids, plus smooth CSS icon rotation.
 */

import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import Hero from "@/components/Hero";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import { FAQS } from "@/data/faqs";
import {
  BLEED_RED,
  BONE_WHITE,
  DEPOSIT_MIN,
  INK_BLACK,
  OG_IMAGE,
  POLICIES,
  SITE_URL,
} from "@/lib/constants";
import { formatUSD } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "FAQ",
  description: `Common questions about Bleeding Ink in Johnstown, PA — walk-ins, ${formatUSD(DEPOSIT_MIN)} deposit, 18+ age policy, aftercare, and coverups.`,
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
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer,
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
      <Hero
        variant="compact"
        eyebrow="FAQ"
        headline="Questions & Answers"
        tagline="Everything you might want to know before stopping by."
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "FAQ", href: "/faq" },
        ]}
      />

      <section style={{ padding: "48px 24px 80px" }}>
        <div style={{ maxWidth: 880, margin: "0 auto" }}>
          <SectionHeading
            surface="dark"
            eyebrow="Common Questions"
            heading={`${FAQS.length} quick answers`}
            body={`If you don't see your question here, send us a message from the contact page and we'll get back to you within ${POLICIES.responseSla}.`}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {FAQS.map((faq, i) => {
              const anchor = `q${i + 1}`;
              return (
                <details
                  key={anchor}
                  id={anchor}
                  className="faq-details"
                  style={{
                    scrollMarginTop: 96,
                    background: BONE_WHITE,
                    color: INK_BLACK,
                    padding: 0,
                    border: "1px solid rgba(10, 10, 10, 0.1)",
                  }}
                >
                  <summary
                    style={{
                      cursor: "pointer",
                      padding: 24,
                      fontWeight: 700,
                      fontSize: 17,
                      listStyle: "none",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 16,
                    }}
                  >
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="faq-icon"
                      style={{
                        flexShrink: 0,
                        width: 26,
                        height: 26,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: BLEED_RED,
                        color: BONE_WHITE,
                        fontSize: 18,
                        fontWeight: 400,
                        lineHeight: 1,
                      }}
                    >
                      +
                    </span>
                  </summary>
                  <div style={{ padding: "0 24px 24px", fontSize: 15, lineHeight: 1.65 }}>
                    <p style={{ margin: 0, marginBottom: 10 }}>{faq.answer}</p>
                    <a
                      href={`#${anchor}`}
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: BLEED_RED,
                        textDecoration: "none",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      Permalink #{anchor}
                    </a>
                  </div>
                </details>
              );
            })}
          </div>

          {/* CTA strip */}
          <div
            style={{
              marginTop: 48,
              padding: 32,
              background: BLEED_RED,
              color: BONE_WHITE,
              textAlign: "center",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 32,
                textTransform: "uppercase",
                margin: 0,
                marginBottom: 12,
                letterSpacing: "-0.01em",
              }}
            >
              Still have questions?
            </h3>
            <p style={{ fontSize: 16, margin: 0, marginBottom: 24, opacity: 0.95 }}>
              Drop us a message and we&rsquo;ll get back to you within {POLICIES.responseSla}.
            </p>
            <Link
              href="/contact"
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
              }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
