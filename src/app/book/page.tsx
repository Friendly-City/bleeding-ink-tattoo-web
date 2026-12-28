/**
 * Book a session - /book.
 *
 * Hybrid booking flow: progressive 3-step custom consultation wizard
 * (with URL prefill, localStorage drafts, and reference/coverup photo uploads)
 * + env-gated GlossGenius direct booking tab when NEXT_PUBLIC_GLOSSGENIUS_URL is set.
 */

import { Phone, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import GlossGeniusEmbed from "@/components/GlossGeniusEmbed";
import OpenStatusBadge from "@/components/OpenStatusBadge";
import PageHeader from "@/components/PageHeader";
import { DEPOSIT_MIN, DEPOSIT_POLICY, POLICIES, SHOP } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { cleanPunctuation, formatUSD, telLink } from "@/lib/utils";
import ConsultationForm from "./ConsultationForm";

export const metadata = buildMetadata({
  title: "Book a Session",
  description: `Book a free consultation or tattoo session at Bleeding Ink in Johnstown, PA. Tell us your idea, attach reference or coverup photos, and pick your artist. We respond within ${cleanPunctuation(POLICIES.responseSla)}.`,
  path: "/book",
  image: "/og/book.png",
  keywords: [
    "book tattoo johnstown pa",
    "tattoo consultation johnstown",
    "tattoo appointment johnstown",
  ],
  robots: { index: true, follow: true },
});

export default function BookPage() {
  const glossGeniusUrl = process.env.NEXT_PUBLIC_GLOSSGENIUS_URL;
  const responseWindow = cleanPunctuation(POLICIES.responseSla);

  const nextSteps = [
    `We reply within ${responseWindow} with questions or times to connect.`,
    `Free consultation with ${SHOP.owner} and our studio team to nail down design, sizing, and your quote.`,
    `Once you are ready to lock a date, a ${formatUSD(DEPOSIT_MIN)} ${DEPOSIT_POLICY} deposit secures your appointment.`,
    `Show up with valid photo ID (${POLICIES.minAgeShort}), get tattooed, and leave with work built to last.`,
  ];

  return (
    <>
      <PageHeader
        eyebrow="Book"
        headline="Book a Session"
        description="Start with a free consultation in 3 quick steps. Share your size, placement, and reference or coverup photos with zero obligation."
        badge={<OpenStatusBadge />}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Book a Session", href: "/book" },
        ]}
      />

      <section className="bg-canvas py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.95fr)] lg:gap-12">
            {/* Left: elevated obsidian 3-step consultation wizard / GlossGenius switcher */}
            <div className="rounded-2xl border border-white/15 bg-surface p-5 sm:p-8">
              <div className="mb-6 border-b border-white/10 pb-5">
                <h2 className="m-0 font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
                  Tell us about your idea
                </h2>
                <p className="mt-2 mb-0 text-sm leading-relaxed text-ink-secondary">
                  The more detail you share on size, placement, and reference or coverup photos, the faster we can send an accurate reply.
                </p>
              </div>

              <GlossGeniusEmbed bookingUrl={glossGeniusUrl}>
                <ConsultationForm />
              </GlossGeniusEmbed>
            </div>

            {/* Right: sticky studio expectations + $65 deposit summary rail */}
            <aside className="space-y-6 self-start lg:sticky lg:top-24">
              <div className="rounded-2xl border border-white/15 bg-surface p-6">
                <h2 className="m-0 font-display text-xl font-bold tracking-tight text-ink-primary sm:text-2xl">
                  What happens next
                </h2>
                <ol className="mt-5 mb-0 list-none space-y-4 p-0">
                  {nextSteps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3.5 text-sm leading-relaxed text-ink-secondary"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent-text/50 bg-accent/15 font-mono text-xs font-semibold text-accent-text">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-accent-text/45 bg-accent/15 p-6">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck
                    size={20}
                    weight="regular"
                    aria-hidden="true"
                    className="shrink-0 text-accent-text"
                  />
                  <h3 className="m-0 font-display text-lg font-bold tracking-tight text-ink-primary">
                    Deposit:{" "}
                    <span className="font-mono">
                      {formatUSD(DEPOSIT_MIN)}
                    </span>{" "}
                    {DEPOSIT_POLICY}
                  </h3>
                </div>
                <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary">
                  Applies toward the final cost of your tattoo. Reschedule once for free with{" "}
                  <span className="font-mono text-ink-primary">
                    {POLICIES.rescheduleNoticeHours}+
                  </span>{" "}
                  hours notice; late cancellations or no-shows forfeit the deposit.
                </p>
                <p className="mt-3 mb-0 border-t border-white/10 pt-3 text-xs text-ink-secondary">
                  Accepted in studio: {POLICIES.paymentMethods}. {POLICIES.minAge}.
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-surface p-6 text-sm leading-relaxed text-ink-secondary">
                <p className="m-0 font-semibold text-ink-primary">
                  Walk-ins always welcome
                </p>
                <p className="mt-1.5 mb-4">
                  Stop by {SHOP.address.mall} during open hours for small pieces, flash, or an in-person consult.
                </p>
                <a
                  href={telLink()}
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 font-mono text-sm font-semibold text-ink-primary no-underline transition-colors hover:border-white/60"
                  aria-label={`Call Bleeding Ink at ${SHOP.phone.display}`}
                >
                  <Phone size={16} weight="regular" aria-hidden="true" className="text-accent-text" />
                  <span>{SHOP.phone.display}</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
