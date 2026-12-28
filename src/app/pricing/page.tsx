/**
 * Pricing - /pricing.
 *
 * Honest starting prices per service + $65 non-refundable deposit + free consultations.
 * No published hourly rates; final quotes are always given at the consultation.
 */

import Link from "next/link";
import { ArrowRight, Plus } from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/PageHeader";
import { SERVICES } from "@/data/services";
import {
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  OG_IMAGE,
  POLICIES,
} from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { cleanPunctuation, formatUSD } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Pricing",
  description: `Pricing at Bleeding Ink in Johnstown, PA: starting prices per service, ${formatUSD(DEPOSIT_MIN)} ${DEPOSIT_POLICY} deposit, free consultations, walk-ins welcome. Final quote always given upfront.`,
  path: "/pricing",
  image: OG_IMAGE,
  keywords: [
    "tattoo pricing johnstown pa",
    "tattoo shop deposit johnstown",
    "how much does a tattoo cost johnstown",
    "bleeding ink pricing",
  ],
});

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        headline="Honest Pricing"
        description="No hidden hourly surprises. Free consultation first, so you know the price before any ink goes down."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Pricing", href: "/pricing" },
        ]}
      />

      {/* Three pillars: deposit, consultation, quote */}
      <section className="bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-accent/40 bg-surface p-6">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                Deposit
              </div>
              <div className="mt-2 font-mono text-3xl font-bold leading-none text-ink-primary sm:text-4xl">
                {formatUSD(DEPOSIT_MIN)}
              </div>
              <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary">
                Non-refundable. Comes off your final tattoo price.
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
                Walk in or book ahead. No obligation to commit.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-surface p-6">
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Custom Quote
              </div>
              <div className="mt-2 font-display text-3xl font-bold leading-none text-ink-primary sm:text-4xl">
                By piece
              </div>
              <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary">
                Realistic quote at consultation. No surprise add-ons.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Starting prices per service */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              Starting prices by service
            </h2>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
              These are ballpark starting points for simpler pieces. Anything with larger scale, dense detail, or multi-session color is quoted in person at your free consultation so there are never any surprises.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.filter((s) => s.startingPrice).map((s) => (
              <div
                key={s.slug}
                className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-surface p-6 transition-colors hover:border-white/25"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  {s.name}
                </div>
                <div className="font-mono text-2xl font-bold leading-tight text-ink-primary sm:text-3xl">
                  {s.startingPrice}
                </div>
                <p className="m-0 text-sm leading-relaxed text-ink-secondary">
                  {cleanPunctuation(s.shortDescription)}
                </p>
                <div className="mt-auto space-y-3 border-t border-white/10 pt-4">
                  {s.duration && (
                    <div className="font-mono text-xs text-ink-muted">
                      Typical duration: {cleanPunctuation(s.duration)}
                    </div>
                  )}
                  <Link
                    href={`/book?service=${s.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text no-underline transition-colors hover:text-ink-primary"
                  >
                    <span>Book consultation</span>
                    <ArrowRight size={15} weight="regular" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it actually works */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/10 bg-surface p-6 sm:p-10">
            <h2 className="m-0 font-display text-2xl font-bold tracking-[-0.02em] text-ink-primary sm:text-3xl">
              How pricing actually works
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              <p className="m-0">
                <strong className="text-ink-primary">
                  We quote by the piece, not by a flat hourly chart.
                </strong>{" "}
                Tattoo pricing depends on size, detail, placement, color saturation, and whether we are working over existing ink. We show starting ranges above so you have a realistic floor, then confirm the exact number at your free consultation.
              </p>
              <p className="m-0">
                <strong className="text-ink-primary">
                  The{" "}
                  <span className="font-mono">{formatUSD(DEPOSIT_MIN)}</span>{" "}
                  deposit locks your chair time.
                </strong>{" "}
                It is {DEPOSIT_POLICY} and comes straight off your final balance at the session. Reschedule once for free with{" "}
                {POLICIES.rescheduleNoticeHours}+ hours notice.
              </p>
              <p className="m-0">
                <strong className="text-ink-primary">
                  Touch-ups within {POLICIES.touchUpWindow} are free.
                </strong>{" "}
                Once ink heals, any light spot that needs attention is on us with standard aftercare.
              </p>
              <p className="m-0">
                <strong className="text-ink-primary">
                  {POLICIES.paymentMethods} all accepted.
                </strong>{" "}
                Deposit at booking, balance at your session.
              </p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="mt-0 mb-4 text-sm text-ink-primary sm:text-base">
                <strong>Walk-ins welcome.</strong> Stop in for a quick quote or small piece, or book ahead for custom sessions.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/book" className="btn-primary">
                  <span>Book a free consultation</span>
                  <ArrowRight size={16} weight="regular" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="btn-secondary border-white/40 hover:border-white/60"
                >
                  See all services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Common pricing questions */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <h2 className="mt-0 mb-6 font-display text-2xl font-bold tracking-[-0.02em] text-ink-primary sm:text-3xl">
            Common pricing questions
          </h2>
          <div className="space-y-3">
            <FaqItem q="Why don't you post hourly rates?">
              Because every piece and placement is different. Flat hourly menus push clients to shop by speed instead of quality. We would rather give you an accurate piece quote during a free consultation.
            </FaqItem>
            <FaqItem q="Does the deposit go toward my tattoo?">
              Yes. The full{" "}
              <span className="font-mono text-ink-primary">
                {formatUSD(DEPOSIT_MIN)}
              </span>{" "}
              deposit comes right off your final price at the session.
            </FaqItem>
            <FaqItem q="Is the deposit refundable?">
              No. The deposit reserves your artist&rsquo;s time and stencil prep. You can reschedule once at no charge with{" "}
              {POLICIES.rescheduleNoticeHours}+ hours notice; late cancellations or no-shows forfeit the deposit.
            </FaqItem>
            <FaqItem q="Do you have a shop minimum?">
              Session minimums vary slightly by placement and piece: small walk-in pieces typically start around{" "}
              <span className="font-mono text-ink-primary">
                {formatUSD(100)}-{formatUSD(150)}
              </span>
              , and custom sessions start at{" "}
              <span className="font-mono text-ink-primary">
                {formatUSD(150)}+
              </span>
              . We confirm your exact quote before tattooing.
            </FaqItem>
            <FaqItem q="Can I pay in installments?">
              We do not offer payment plans. The{" "}
              <span className="font-mono text-ink-primary">
                {formatUSD(DEPOSIT_MIN)}
              </span>{" "}
              deposit secures your date, and the remaining balance is due at your session. Larger multi-session pieces are paid per session.
            </FaqItem>
          </div>
        </div>
      </section>
    </>
  );
}

function FaqItem({ q, children }: { q: string; children: React.ReactNode }) {
  return (
    <details className="faq-details rounded-2xl border border-white/10 bg-surface transition-colors hover:border-white/25">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-base font-semibold text-ink-primary sm:p-6">
        <span>{q}</span>
        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 bg-surface-raised text-accent-text"
        >
          <Plus size={16} weight="bold" className="faq-icon" />
        </span>
      </summary>
      <div className="border-t border-white/10 px-5 pt-4 pb-5 text-sm leading-relaxed text-ink-secondary sm:px-6 sm:pb-6 sm:text-base">
        {children}
      </div>
    </details>
  );
}
