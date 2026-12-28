/**
 * Aftercare - /aftercare.
 *
 * 7-section comprehensive tattoo aftercare guide + interactive tracker +
 * preserved 1-page black-on-white US Letter @media print handout.
 */

import Link from "next/link";
import { ArrowRight, Phone } from "@phosphor-icons/react/dist/ssr";
import AftercareTracker from "@/components/AftercareTracker";
import PageHeader from "@/components/PageHeader";
import TocList from "@/components/TocList";
import { SHOP_HOURS_SUMMARY } from "@/data/guides";
import {
  DEPOSIT_MIN,
  POLICIES,
  SHOP,
  SITE_URL,
} from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { cleanPunctuation, formatUSD, telLink } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Tattoo Aftercare Guide",
  description:
    "Complete tattoo aftercare guide from Bleeding Ink in Johnstown, PA. First 24 hours, washing, moisturizing, sun exposure, swimming, signs of infection, and the full healing timeline.",
  path: "/aftercare",
  image: "/og/aftercare.png",
  keywords: [
    "tattoo aftercare",
    "tattoo healing",
    "tattoo aftercare instructions",
    "new tattoo care",
    "tattoo infection signs",
    "tattoo peeling",
    "healing tattoo johnstown",
  ],
});

const SECTIONS = [
  {
    id: "first-24",
    number: "01",
    title: "The first 24 hours",
    summary: "Keep the bandage on, stay clean, let it breathe.",
    bullets: [
      "Leave your bandage on for 2-6 hours (your artist will tell you the exact timing when we wrap it).",
      "After removing the bandage, gently wash with lukewarm water and unscented soap.",
      "Pat dry with a clean paper towel. Do not rub, and skip reused bath towels.",
      "Let the tattoo air-dry for 10-15 minutes before applying anything.",
      "Wear loose, clean, breathable clothing over the area. Tight fabrics trap moisture and friction.",
    ],
  },
  {
    id: "week-one",
    number: "02",
    title: "Days 1-3: washing routine",
    summary: "Twice a day. Gentle. Unscented.",
    bullets: [
      "Wash the tattoo twice a day, morning and night, with lukewarm water and fragrance-free soap.",
      "Use clean hands only (avoid washcloths or loofahs while healing).",
      "Pat dry completely before applying moisturizer.",
      "Apply a very thin layer of unscented ointment or lotion so the skin can still breathe through it.",
      "Do not re-bandage unless your artist specifically gave you second-skin instructions.",
    ],
  },
  {
    id: "weeks-two-three",
    number: "03",
    title: "Days 3-14: peeling + itching",
    summary: "This is the ugly phase. Do not pick.",
    bullets: [
      "The tattoo will start to peel and flake like a sunburn around days 4-7. This is completely normal.",
      "It will itch. Do NOT scratch, as you can pull ink out and cause scarring.",
      "Tap lightly over clean clothing if the itching gets intense.",
      "Continue gentle washing and light unscented moisturizing twice daily through the peeling phase.",
      "Let any light scabs fall off on their own. Picking scabs causes patchy spots and delays healing.",
    ],
  },
  {
    id: "sun",
    number: "04",
    title: "Sun exposure",
    summary: "UV fades tattoos. Always protect.",
    bullets: [
      "Keep new tattoos out of direct sunlight for at least the first 2 weeks. Cover with loose clothing.",
      "Once healed, always apply SPF 30+ broad-spectrum sunscreen whenever the tattoo is exposed to sun.",
      "UV exposure is the #1 cause of premature fading, even years after healing.",
      "Avoid tanning beds completely on healing or healed tattoos.",
      "UPF-rated clothing is the best protection during long days outdoors.",
    ],
  },
  {
    id: "swimming",
    number: "05",
    title: "Swimming & water exposure",
    summary: "No pools, hot tubs, lakes, or baths until fully healed.",
    bullets: [
      "Do not submerge the tattoo in water for at least 2-3 weeks: no swimming, hot tubs, baths, or lakes.",
      "Quick showers are fine. Avoid letting direct high-pressure spray hit the fresh tattoo for the first few days.",
      "Pools and hot tubs carry chlorine and bacteria that irritate healing skin and can cause infection.",
      "Lakes, rivers, and oceans harbor bacteria that can infect open skin. Wait until peeling is completely finished.",
      "Once healed, rinse with clean water after swimming and re-apply sunscreen.",
    ],
  },
  {
    id: "infection",
    number: "06",
    title: "Signs of infection (contact us or a doctor)",
    summary: "When in doubt, reach out. We would rather hear from you.",
    bullets: [
      "Redness or swelling that spreads or worsens after day 3.",
      "Thick yellow/green drainage or a foul odor (light clear plasma weeping in the first 24-48 hours is normal).",
      "Fever, chills, or feeling generally unwell.",
      "Red streaks radiating outward from the tattoo.",
      "Throbbing pain that intensifies instead of easing after day 3.",
      `If you notice any of these signs, call us at ${SHOP.phone.display} or see a doctor promptly. Do not wait.`,
    ],
  },
  {
    id: "timeline",
    number: "07",
    title: "Full healing timeline",
    summary: "Surface heals in 2-4 weeks. Deeper skin settles over months.",
    bullets: [
      "Week 1: Tender, slightly red, warm to the touch. Initial surface closure begins.",
      "Weeks 2-3: Peeling and itching as the outer layer repairs itself.",
      "Weeks 4-6: Surface looks healed, though the underlying tissue is still settling.",
      "Months 2-6: Deeper skin layers finish remodeling and ink settles into its final tone.",
      "Wait until at least 4-6 weeks of healing before assessing whether a touch-up is needed.",
    ],
  },
];

export default function AftercarePage() {
  const hoursSummary = cleanPunctuation(SHOP_HOURS_SUMMARY);

  return (
    <>
      {/* Print-only letterhead so printed sheets are crisp, branded, and compact */}
      <div className="print-only print-care-header">
        <div className="flex flex-nowrap items-baseline justify-between gap-3">
          <div className="flex-auto">
            <div className="font-display text-[15pt] uppercase leading-none tracking-[-0.01em]">
              {SHOP.legal} | Tattoo Aftercare Sheet
            </div>
            <div className="mt-1 text-[9pt]">
              {SHOP.address.mall} · {SHOP.address.street}
              {SHOP.address.suite ? `, ${SHOP.address.suite}` : ""},{" "}
              {SHOP.address.city}, {SHOP.address.state} {SHOP.address.zip}
            </div>
          </div>
          <div className="shrink-0 text-right text-[9pt] leading-[1.35]">
            <div>
              <strong>{SHOP.phone.display}</strong>
            </div>
            <div>{hoursSummary}</div>
            <div>{SITE_URL}/aftercare</div>
          </div>
        </div>
      </div>

      {/* PageHeader already applies className="no-print" */}
      <PageHeader
        eyebrow="Aftercare"
        headline="Heal Guide"
        description="Fresh ink is the start. How you care for it determines how sharp it looks years from now."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Aftercare", href: "/aftercare" },
        ]}
      />

      {/* Interactive healing stage tracker + print button (has className="no-print") */}
      <AftercareTracker />

      {/* TOC */}
      <nav
        aria-label="Table of contents"
        className="no-print bg-canvas pt-6"
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/10 bg-surface p-6">
            <h2 className="mt-0 mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              What&rsquo;s inside
            </h2>
            <TocList
              links={SECTIONS.map((s) => ({
                href: `#${s.id}`,
                number: s.number,
                label: s.title,
              }))}
            />
          </div>
        </div>
      </nav>

      {/* 7 Care Sections (also powers the 2-column 1-page print sheet) */}
      <section className="print-care-sheet bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          {SECTIONS.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              className={`print-care-article scroll-mt-24 py-8 sm:py-10 ${
                i === 0 ? "" : "border-t border-white/10"
              }`}
            >
              <div className="mb-2 flex items-baseline gap-4">
                <span
                  className="print-care-number font-mono text-2xl font-bold leading-none text-accent-text sm:text-3xl"
                  aria-hidden="true"
                >
                  {s.number}
                </span>
                <h2 className="m-0 font-display text-2xl font-bold tracking-[-0.02em] leading-tight text-ink-primary sm:text-3xl">
                  {s.title}
                </h2>
              </div>

              <p className="print-care-summary mt-0 mb-5 text-base italic text-ink-secondary">
                {s.summary}
              </p>

              <ul className="print-care-list m-0 list-none space-y-3 p-0 text-sm leading-relaxed text-ink-primary sm:text-base">
                {s.bullets.map((bullet, j) => (
                  <li key={j} className="relative pl-5">
                    <span
                      className="print-care-bullet absolute top-0 left-0 font-bold text-accent-text"
                      aria-hidden="true"
                    >
                      ▸
                    </span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Print-only footer reminder */}
      <div className="print-only print-care-footer">
        <strong>Questions or signs of infection?</strong> Call {SHOP.legal} at{" "}
        {SHOP.phone.display} ({hoursSummary}) or see a doctor promptly. Touch-up
        assessment window: {POLICIES.touchUpWindow}.
      </div>

      {/* Quick reminder card */}
      <section className="no-print border-t border-white/10 bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-accent/40 bg-surface p-8 text-center sm:p-10">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              Questions or worried about healing?
            </h2>
            <p className="mx-auto mt-3 mb-6 max-w-[56ch] text-base leading-relaxed text-ink-secondary">
              We would rather hear from you than have you second-guessing your healing. Call or message us for quick answers with zero judgment.
            </p>
            <a href={telLink()} className="btn-primary">
              <Phone size={18} weight="regular" aria-hidden="true" />
              <span>Call {SHOP.phone.display}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Bottom nav to portfolio & booking */}
      <section className="no-print border-t border-white/10 bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/10 bg-surface p-8 text-center sm:p-12">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              Plan your next piece
            </h2>
            <p className="mx-auto mt-3 mb-7 max-w-[56ch] text-base leading-relaxed text-ink-secondary">
              Browse our portfolio of work, then book a free consultation. Walk-ins are welcome, and a{" "}
              <span className="font-mono text-ink-primary">
                {formatUSD(DEPOSIT_MIN)}
              </span>{" "}
              deposit locks your slot.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/portfolio" className="btn-primary">
                <span>See Portfolio</span>
                <ArrowRight size={16} weight="regular" aria-hidden="true" />
              </Link>
              <Link
                href="/book"
                className="btn-secondary border-white/40 hover:border-white/60"
              >
                Book a Session
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
