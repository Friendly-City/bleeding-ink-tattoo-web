/**
 * Legal - /legal.
 *
 * Combined Privacy Policy + Terms of Service aligned with studio policies
 * (18+ strict, 60-day touch-ups, $65 non-refundable deposit, 48h reschedule).
 * Marked clearly for attorney review before full production launch.
 */

import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import {
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  OG_IMAGE,
  POLICIES,
  SHOP,
} from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { cleanPunctuation, formatUSD, telLink } from "@/lib/utils";

const CLEAN_SLA = cleanPunctuation(POLICIES.responseSla);

export const metadata = buildMetadata({
  title: "Privacy & Terms",
  description:
    "Bleeding Ink's privacy policy and terms of service: how we handle consultation inquiries, deposits, age verification, and portfolio photos.",
  path: "/legal",
  image: OG_IMAGE,
  keywords: ["bleeding ink privacy", "tattoo shop terms", "tattoo deposit policy"],
});

const LAST_UPDATED = "December 27, 2026";

const SECTIONS = [
  {
    id: "privacy",
    eyebrow: "Privacy Policy",
    title: "What we collect and how we use it",
    body: (
      <>
        <p className="m-0 mb-4">
          We collect only the information you submit directly through our Contact or Book Consultation forms: your name, phone number, email address, optional Instagram handle, tattoo details, and any reference or existing tattoo photos you choose to attach.
        </p>
        <p className="m-0 mb-4">
          We use this information solely to respond to your inquiry and schedule your consultation or appointment. We do not sell, rent, or trade your personal information with third parties, and we do not run advertising retargeting trackers on this site.
        </p>
        <p className="m-0">
          When live booking or email delivery is enabled, inquiries are routed securely to the studio team so we can reply within {CLEAN_SLA}. You can request deletion of your inquiry records at any time through our{" "}
          <Link
            href="/contact"
            className="font-semibold text-accent-text underline underline-offset-4 transition-colors hover:text-ink-primary"
          >
            Contact page
          </Link>{" "}
          or by calling{" "}
          <a
            href={telLink()}
            className="font-semibold text-ink-primary underline underline-offset-4 transition-colors hover:text-accent-text"
          >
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
    title: "Booking, deposit, cancellation, and age rules",
    body: (
      <>
        <p className="m-0 mb-4">
          <strong className="font-semibold text-ink-primary">Walk-ins are always welcome</strong>{" "}
          for consultations and small pieces during shop hours. For custom work, sessions are booked by appointment once your deposit is received.
        </p>
        <p className="m-0 mb-4">
          <strong className="font-semibold text-ink-primary">
            The {formatUSD(DEPOSIT_MIN)} deposit is {DEPOSIT_POLICY}.
          </strong>{" "}
          It comes directly off the final price of your tattoo. Reschedules with{" "}
          {POLICIES.rescheduleNoticeHours}+ hours notice transfer your deposit to a new appointment date (one time). Reschedules inside{" "}
          {POLICIES.rescheduleNoticeHours} hours, or no-shows, forfeit the deposit.
        </p>
        <p className="m-0 mb-4">
          <strong className="font-semibold text-ink-primary">Age requirement:</strong>{" "}
          {POLICIES.minAge}. Valid government-issued photo ID is required at every tattoo session.
        </p>
        <p className="m-0 mb-4">
          <strong className="font-semibold text-ink-primary">Health &amp; consent:</strong>{" "}
          Allergies, skin conditions, medications, and any prior healing complications must be disclosed before tattooing. We follow strict single-use needle and sterilization standards.
        </p>
        <p className="m-0">
          <strong className="font-semibold text-ink-primary">Touch-ups &amp; refunds:</strong>{" "}
          Deposits are {DEPOSIT_POLICY}. Complimentary touch-ups are included within{" "}
          {POLICIES.touchUpWindow} of your original session (assuming proper aftercare).
        </p>
      </>
    ),
  },
  {
    id: "photos",
    eyebrow: "Photo & Portfolio Rights",
    title: "If we photograph your piece",
    body: (
      <>
        <p className="m-0 mb-4">
          We love showcasing finished work in our portfolio and social channels. Your artist will always ask before photographing your tattoo for the website or social media.
        </p>
        <p className="m-0">
          If you would prefer your tattoo stay private, let your artist know at the session, or reach out later via our{" "}
          <Link
            href="/contact"
            className="font-semibold text-accent-text underline underline-offset-4 transition-colors hover:text-ink-primary"
          >
            Contact page
          </Link>{" "}
          and we will promptly remove it.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    eyebrow: "Cookies & Local Storage",
    title: "How this site handles browser data",
    body: (
      <>
        <p className="m-0 mb-4">
          This website does not set third-party advertising cookies or cross-site tracking pixels. While filling out the consultation form on{" "}
          <Link
            href="/book"
            className="font-semibold text-accent-text underline underline-offset-4 transition-colors hover:text-ink-primary"
          >
            /book
          </Link>
          , your text draft is saved locally in your browser&rsquo;s{" "}
          <code className="rounded bg-surface-raised px-1.5 py-0.5 font-mono text-xs text-ink-primary">
            localStorage
          </code>{" "}
          so you do not lose your progress. It stays strictly on your device and can be cleared with one click at any time.
        </p>
        <p className="m-0">
          Our hosting provider (Cloudflare) may process standard edge security metadata (such as request timestamps and bot-mitigation cookies like{" "}
          <code className="rounded bg-surface-raised px-1.5 py-0.5 font-mono text-xs text-ink-primary">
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
      <p className="m-0">
        Use our{" "}
        <Link
          href="/contact"
          className="font-semibold text-accent-text underline underline-offset-4 transition-colors hover:text-ink-primary"
        >
          Contact page
        </Link>{" "}
        or call{" "}
        <a
          href={telLink()}
          className="font-semibold text-ink-primary underline underline-offset-4 transition-colors hover:text-accent-text"
        >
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
      <PageHeader
        eyebrow="Legal"
        headline="Privacy & Terms"
        description="Studio policies covering consultation inquiries, deposits, reschedules, 18+ age verification, and portfolio photography."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Legal", href: "/legal" },
        ]}
      />

      {/* Draft policy notice + jump nav */}
      <section className="bg-canvas pt-10 pb-6">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-sm font-medium text-ink-primary">
            DRAFT STUDIO POLICIES: have an attorney review before full production launch.
          </div>

          <p className="mt-4 mb-0 font-mono text-xs text-ink-muted">
            Last updated: {LAST_UPDATED}
          </p>

          <nav
            aria-label="Legal sections"
            className="mt-6 rounded-2xl border border-white/10 bg-surface p-6"
          >
            <p className="mt-0 mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              Jump to
            </p>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-sm">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-ink-primary underline underline-offset-4 transition-colors hover:text-accent-text"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* Legal sections */}
      <section className="bg-canvas py-10 pb-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-[65ch] divide-y divide-white/10">
            {SECTIONS.map((s, idx) => (
              <article
                key={s.id}
                id={s.id}
                className={`scroll-mt-24 py-10 ${idx === 0 ? "pt-4" : ""}`}
              >
                <p className="m-0 mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
                  {s.eyebrow}
                </p>
                <h2 className="m-0 mb-5 font-display text-2xl font-bold tracking-[-0.02em] leading-tight text-ink-primary sm:text-3xl">
                  {s.title}
                </h2>
                <div className="text-base leading-relaxed text-ink-secondary">
                  {s.body}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
