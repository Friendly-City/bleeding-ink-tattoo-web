/**
 * Legal — /legal.
 *
 * Combined Privacy Policy + Terms of Service aligned with studio policies
 * (18+ strict, 60-day touch-ups, $65 non-refundable deposit, 48h reschedule).
 * Marked clearly for attorney review before full production launch.
 */

import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import Hero from "@/components/Hero";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  BLEED_RED,
  BLEED_RED_BRIGHT,
  BONE_WHITE,
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  OG_IMAGE,
  POLICIES,
  SHOP,
} from "@/lib/constants";
import { formatUSD, telLink } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Privacy & Terms",
  description:
    "Bleeding Ink's privacy policy and terms of service — how we handle consultation inquiries, deposits, age verification, and portfolio photos.",
  path: "/legal",
  image: OG_IMAGE,
  keywords: ["bleeding ink privacy", "tattoo shop terms", "tattoo deposit policy"],
});

const LAST_UPDATED = "December 27, 2026";

const SECTIONS = [
  {
    id: "privacy",
    eyebrow: "Privacy Policy",
    title: "What we collect · how we use it",
    body: (
      <>
        <p style={{ margin: 0, marginBottom: 16 }}>
          We collect only the information you submit directly through our Contact
          or Book Consultation forms: your name, phone number, email address,
          optional Instagram handle, tattoo details, and any reference or existing
          tattoo photos you choose to attach.
        </p>
        <p style={{ margin: 0, marginBottom: 16 }}>
          We use this information solely to respond to your inquiry and schedule
          your consultation or appointment. We do not sell, rent, or trade your
          personal information with third parties, and we do not run advertising
          retargeting trackers on this site.
        </p>
        <p style={{ margin: 0, marginBottom: 16 }}>
          When live booking or email delivery is enabled, inquiries are routed
          securely to the studio team so we can reply within {POLICIES.responseSla}.
          You can request deletion of your inquiry records at any time through our{" "}
          <Link href="/contact" style={{ color: BLEED_RED_BRIGHT, fontWeight: 700 }}>
            Contact page
          </Link>{" "}
          or by calling{" "}
          <a href={telLink()} style={{ color: BONE_WHITE, fontWeight: 700 }}>
            {SHOP.phone.display}
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "terms",
    eyebrow: "Terms of Service",
    title: "Booking, deposit, cancellation, age",
    body: (
      <>
        <p style={{ margin: 0, marginBottom: 16 }}>
          <strong>Walk-ins are always welcome</strong> for consultations and
          small pieces during shop hours. For custom work, sessions are booked by
          appointment once your deposit is received.
        </p>
        <p style={{ margin: 0, marginBottom: 16 }}>
          <strong>
            The {formatUSD(DEPOSIT_MIN)} deposit is {DEPOSIT_POLICY}.
          </strong>{" "}
          It comes directly off the final price of your tattoo. Reschedules with{" "}
          {POLICIES.rescheduleNoticeHours}+ hours notice transfer your deposit to
          a new appointment date (one time). Reschedules inside{" "}
          {POLICIES.rescheduleNoticeHours} hours, or no-shows, forfeit the deposit.
        </p>
        <p style={{ margin: 0, marginBottom: 16 }}>
          <strong>Age requirement:</strong> {POLICIES.minAge}. Valid
          government-issued photo ID is required at every tattoo session.
        </p>
        <p style={{ margin: 0, marginBottom: 16 }}>
          <strong>Health &amp; consent:</strong> Allergies, skin conditions,
          medications, and any prior healing complications must be disclosed
          before tattooing. We follow strict single-use needle and sterilization
          standards.
        </p>
        <p style={{ margin: 0, marginBottom: 16 }}>
          <strong>Touch-ups &amp; refunds:</strong> Deposits are {DEPOSIT_POLICY}.
          Complimentary touch-ups are included within {POLICIES.touchUpWindow} of
          your original session (assuming proper aftercare).
        </p>
      </>
    ),
  },
  {
    id: "photos",
    eyebrow: "Photo + portfolio rights",
    title: "If we photograph your piece",
    body: (
      <>
        <p style={{ margin: 0, marginBottom: 16 }}>
          We love showcasing finished work in our portfolio and social channels.
          Your artist will always ask before photographing your tattoo for the
          website or social media.
        </p>
        <p style={{ margin: 0, marginBottom: 16 }}>
          If you&rsquo;d prefer your tattoo stay private, let your artist know at
          the session — or reach out later via our{" "}
          <Link href="/contact" style={{ color: BLEED_RED_BRIGHT, fontWeight: 700 }}>
            Contact page
          </Link>{" "}
          and we&rsquo;ll promptly remove it.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    eyebrow: "Cookies + analytics",
    title: "How this site handles browser data",
    body: (
      <>
        <p style={{ margin: 0, marginBottom: 16 }}>
          This website does not set third-party advertising cookies or cross-site
          tracking pixels. While filling out the consultation form on{" "}
          <Link href="/book" style={{ color: BLEED_RED_BRIGHT, fontWeight: 700 }}>
            /book
          </Link>
          , your text draft is saved locally in your browser&rsquo;s{" "}
          <code
            style={{
              background: "rgba(245, 241, 232, 0.1)",
              padding: "2px 6px",
              color: BONE_WHITE,
            }}
          >
            localStorage
          </code>{" "}
          so you don&rsquo;t lose your progress — it stays strictly on your device
          and can be cleared with one click at any time.
        </p>
        <p style={{ margin: 0, marginBottom: 16 }}>
          Our hosting provider (Cloudflare) may process standard edge security
          metadata (such as request timestamps and bot-mitigation cookies like{" "}
          <code
            style={{
              background: "rgba(245, 241, 232, 0.1)",
              padding: "2px 6px",
              color: BONE_WHITE,
            }}
          >
            __cf_bm
          </code>
          ) strictly to protect the site from abuse and keep pages fast.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    eyebrow: "Questions",
    title: "How to reach us",
    body: (
      <p style={{ margin: 0 }}>
        Use our{" "}
        <Link href="/contact" style={{ color: BLEED_RED_BRIGHT, fontWeight: 700 }}>
          Contact page
        </Link>{" "}
        or call{" "}
        <a href={telLink()} style={{ color: BONE_WHITE, fontWeight: 700 }}>
          {SHOP.phone.display}
        </a>{" "}
        during shop hours. In person: {SHOP.address.mall}, {SHOP.address.street},{" "}
        {SHOP.address.city}, {SHOP.address.state} {SHOP.address.zip}.
      </p>
    ),
  },
];

export default function LegalPage() {
  return (
    <>
      <Hero variant="compact" eyebrow="Legal" headline="PRIVACY & TERMS" />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Legal", href: "/legal" },
        ]}
      />

      {/* Demo notice bar */}
      <section style={{ background: BLEED_RED, color: BONE_WHITE, padding: "12px 24px", textAlign: "center" }}>
        <p style={{ margin: 0, fontSize: 13, fontWeight: 600 }}>
          DRAFT STUDIO POLICIES — have an attorney review before full production launch.
        </p>
      </section>

      <section style={{ padding: "36px 24px 16px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <p style={{ margin: 0, fontSize: 13, opacity: 0.72, textAlign: "center" }}>
            Last updated: {LAST_UPDATED}
          </p>
        </div>
      </section>

      {/* TOC */}
      <section style={{ padding: "0 24px 32px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <nav
            aria-label="Legal sections"
            style={{
              padding: 20,
              border: "1px solid rgba(245, 241, 232, 0.16)",
              background: "rgba(245, 241, 232, 0.04)",
            }}
          >
            <p
              style={{
                fontSize: 12,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                margin: 0,
                marginBottom: 12,
                color: BLEED_RED_BRIGHT,
              }}
            >
              Jump to
            </p>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    style={{ fontSize: 14, color: BONE_WHITE, textDecoration: "underline", textUnderlineOffset: 3 }}
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* Sections */}
      <section style={{ padding: "20px 24px 80px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", flexDirection: "column", gap: 56 }}>
          {SECTIONS.map((s) => (
            <article key={s.id} id={s.id} style={{ scrollMarginTop: 92 }}>
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: BLEED_RED_BRIGHT,
                  margin: 0,
                  marginBottom: 12,
                }}
              >
                {s.eyebrow}
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(28px, 4vw, 36px)",
                  textTransform: "uppercase",
                  letterSpacing: "-0.01em",
                  margin: 0,
                  marginBottom: 24,
                  lineHeight: 1.05,
                }}
              >
                {s.title}
              </h2>
              <div style={{ fontSize: 16, lineHeight: 1.65, opacity: 0.88 }}>
                {s.body}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
