/**
 * Services — /services.
 *
 * Lists all 4 core services with unified OfferCatalog JSON-LD linked to
 * root layout's canonical #business entity.
 */

import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import Hero from "@/components/Hero";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES } from "@/data/services";
import {
  BLEED_RED,
  BLEED_RED_BRIGHT,
  BONE_WHITE,
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  INK_BLACK,
  POLICIES,
  SITE_URL,
} from "@/lib/constants";
import { formatUSD } from "@/lib/utils";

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

      <Hero
        variant="compact"
        eyebrow="Services"
        headline="Services"
        tagline="Custom work, coverups, color. Every piece starts with a free conversation."
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
      />

      <section style={{ padding: "48px 24px 64px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <SectionHeading
            surface="dark"
            eyebrow="What We Do"
            heading={`${SERVICES.length} core services`}
            body="From coverups to saturated color work, bring a reference photo, a rough sketch, or an idea — we'll map it out together. Starting prices shown below; final quotes at your free consultation."
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {SERVICES.map((service) => (
              <div key={service.slug} id={service.slug} style={{ display: "flex" }}>
                <ServiceCard service={service} />
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 32,
              padding: "20px 24px",
              border: "1px solid rgba(245, 241, 232, 0.16)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <p style={{ margin: 0, fontSize: 15, color: "rgba(245, 241, 232, 0.88)" }}>
              Planning a coverup? Check scale, ink density, and honest laser-lightening guidance before you book.
            </p>
            <Link
              href="/coverups"
              style={{
                fontSize: 13,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                color: BLEED_RED_BRIGHT,
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              Coverup guide &amp; readiness checker →
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing posture */}
      <section style={{ background: BONE_WHITE, color: INK_BLACK, padding: "64px 24px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <SectionHeading
            surface="light"
            eyebrow="Pricing"
            heading={`Free quote · ${formatUSD(DEPOSIT_MIN)} to book`}
            body={POLICIES.pricingPosture}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 24,
              marginTop: 32,
            }}
          >
            <div style={{ padding: 24, border: `2px solid ${BLEED_RED}` }}>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: BLEED_RED, marginBottom: 8 }}>
                Deposit
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 40, lineHeight: 1 }}>
                {formatUSD(DEPOSIT_MIN)}
              </div>
              <div style={{ fontSize: 13, opacity: 0.85, marginTop: 8 }}>
                {DEPOSIT_POLICY}. Comes off your final tattoo price.
              </div>
            </div>
            <div style={{ padding: 24, border: "2px solid rgba(10, 10, 10, 0.15)" }}>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>
                Consultation
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 40, lineHeight: 1 }}>Free</div>
              <div style={{ fontSize: 13, opacity: 0.85, marginTop: 8 }}>Walk in or book ahead. No obligation.</div>
            </div>
            <div style={{ padding: 24, border: "2px solid rgba(10, 10, 10, 0.15)" }}>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>
                Final Quote
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 32, lineHeight: 1.1 }}>By piece</div>
              <div style={{ fontSize: 13, opacity: 0.85, marginTop: 8 }}>
                Depends on size and detail. We&rsquo;ll tell you upfront.
              </div>
            </div>
          </div>

          <div style={{ marginTop: 32 }}>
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
              Read full pricing breakdown &amp; FAQs →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "64px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <p style={{ fontSize: 18, opacity: 0.88, margin: 0, marginBottom: 24 }}>
            Ready to talk about your piece? Free consultation, no obligation.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
            <Link href="/book" className="btn-primary" style={{ fontSize: 14 }}>
              Book a Session
            </Link>
            <Link href="/contact" className="btn-secondary-dark" style={{ fontSize: 14 }}>
              Send a Message
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
