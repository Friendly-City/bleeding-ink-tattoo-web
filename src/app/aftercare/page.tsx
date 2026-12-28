/**
 * Aftercare — /aftercare.
 *
 * 7-section comprehensive tattoo aftercare guide. High SEO intent.
 */

import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import Hero from "@/components/Hero";
import Breadcrumbs from "@/components/Breadcrumbs";
import AftercareTracker from "@/components/AftercareTracker";
import TocList from "@/components/TocList";
import {
  BLEED_RED,
  BLEED_RED_BRIGHT,
  BONE_WHITE,
  DEPOSIT_MIN,
  INK_BLACK,
  POLICIES,
  SHOP,
  SITE_URL,
} from "@/lib/constants";
import { formatUSD, telLink } from "@/lib/utils";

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
      "Leave your bandage on for 2–6 hours (your artist will tell you the exact timing when we wrap it).",
      "After removing the bandage, gently wash with lukewarm water and unscented soap.",
      "Pat dry with a clean paper towel — don't rub, and skip reused bath towels.",
      "Let the tattoo air-dry for 10–15 minutes before applying anything.",
      "Wear loose, clean, breathable clothing over the area. Tight fabrics trap moisture and friction.",
    ],
  },
  {
    id: "week-one",
    number: "02",
    title: "Days 1–3: washing routine",
    summary: "Twice a day. Gentle. Unscented.",
    bullets: [
      "Wash the tattoo twice a day — morning and night — with lukewarm water and fragrance-free soap.",
      "Use clean hands only (avoid washcloths or loofahs while healing).",
      "Pat dry completely before applying moisturizer.",
      "Apply a very thin layer of unscented ointment or lotion — you should still see the skin breathe through it.",
      "Don't re-bandage unless your artist specifically gave you second-skin instructions.",
    ],
  },
  {
    id: "weeks-two-three",
    number: "03",
    title: "Days 3–14: peeling + itching",
    summary: "This is the ugly phase. Don't pick.",
    bullets: [
      "The tattoo will start to peel and flake like a sunburn around days 4–7. This is completely normal.",
      "It will itch. Do NOT scratch — you can pull ink out and cause scarring.",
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
      "UV exposure is the #1 cause of premature fading — even years after healing.",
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
      "Do not submerge the tattoo in water for at least 2–3 weeks — no swimming, hot tubs, baths, or lakes.",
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
    summary: "When in doubt, reach out. We'd rather hear from you.",
    bullets: [
      "Redness or swelling that spreads or worsens after day 3.",
      "Thick yellow/green drainage or a foul odor (light clear plasma weeping in the first 24–48 hours is normal).",
      "Fever, chills, or feeling generally unwell.",
      "Red streaks radiating outward from the tattoo.",
      "Throbbing pain that intensifies instead of easing after day 3.",
      `If you notice any of these signs, call us at ${SHOP.phone.display} or see a doctor promptly. Don't wait.`,
    ],
  },
  {
    id: "timeline",
    number: "07",
    title: "Full healing timeline",
    summary: "Surface heals in 2–4 weeks. Deeper skin settles over months.",
    bullets: [
      "Week 1: Tender, slightly red, warm to the touch. Initial surface closure begins.",
      "Weeks 2–3: Peeling and itching as the outer layer repairs itself.",
      "Weeks 4–6: Surface looks healed, though the underlying tissue is still settling.",
      "Months 2–6: Deeper skin layers finish remodeling and ink settles into its final tone.",
      "Wait until at least 4–6 weeks of healing before assessing whether a touch-up is needed.",
    ],
  },
];

export default function AftercarePage() {
  const openHours = SHOP.hours.find((h) => h.hours !== "Closed")?.hours ?? "";
  const openDays = SHOP.hours
    .filter((h) => h.hours !== "Closed")
    .map((h) => h.day.slice(0, 3));
  const hoursSummary =
    openDays.length >= 2 && openHours
      ? `${openDays[0]}–${openDays[openDays.length - 1]} ${openHours}`
      : openHours;

  return (
    <>
      {/* Print-only letterhead so printed sheets are crisp, branded, and compact */}
      <div className="print-only print-care-header">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            gap: 12,
            flexWrap: "nowrap",
          }}
        >
          <div style={{ flex: "1 1 auto" }}>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "15pt",
                textTransform: "uppercase",
                letterSpacing: "-0.01em",
                lineHeight: 1,
              }}
            >
              {SHOP.legal} — Tattoo Aftercare Sheet
            </div>
            <div style={{ fontSize: "9pt", marginTop: 4 }}>
              {SHOP.address.mall} · {SHOP.address.street}
              {SHOP.address.suite ? `, ${SHOP.address.suite}` : ""},{" "}
              {SHOP.address.city}, {SHOP.address.state} {SHOP.address.zip}
            </div>
          </div>
          <div style={{ flexShrink: 0, textAlign: "right", fontSize: "9pt", lineHeight: 1.35 }}>
            <div>
              <strong>{SHOP.phone.display}</strong>
            </div>
            <div>{hoursSummary}</div>
            <div>{SITE_URL}/aftercare</div>
          </div>
        </div>
      </div>

      <div className="no-print">
        <Hero
          variant="compact"
          eyebrow="Aftercare"
          headline="HEAL GUIDE"
          tagline="Fresh ink is the start. How you care for it determines how sharp it looks years from now."
        />
      </div>

      {/* Breadcrumbs immediately below Hero (consistent with every inner page) */}
      <div className="no-print">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Aftercare", href: "/aftercare" },
          ]}
        />
      </div>

      {/* Interactive healing stage tracker + print button */}
      <AftercareTracker />

      {/* TOC */}
      <nav
        aria-label="Table of contents"
        className="no-print"
        style={{
          padding: "24px 20px 0",
          background: INK_BLACK,
          color: BONE_WHITE,
        }}
      >
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            background: "rgba(245, 241, 232, 0.05)",
            border: "1px solid rgba(245, 241, 232, 0.16)",
            padding: "20px 24px",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 18,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              margin: 0,
              marginBottom: 12,
              color: BLEED_RED_BRIGHT,
            }}
          >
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
      </nav>

      {/* Sections */}
      <section
        className="print-care-sheet"
        style={{ padding: "48px 20px 80px", background: INK_BLACK, color: BONE_WHITE }}
      >
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          {SECTIONS.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              className="print-care-article"
              style={{
                scrollMarginTop: 88,
                paddingTop: 40,
                paddingBottom: 40,
                borderTop: i === 0 ? "none" : "1px solid rgba(245, 241, 232, 0.12)",
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 8 }}>
                <span
                  className="print-care-number"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 44,
                    color: BLEED_RED_BRIGHT,
                    lineHeight: 1,
                  }}
                  aria-hidden="true"
                >
                  {s.number}
                </span>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(26px, 4vw, 38px)",
                    margin: 0,
                    textTransform: "uppercase",
                    letterSpacing: "-0.01em",
                    color: BONE_WHITE,
                  }}
                >
                  {s.title}
                </h2>
              </div>

              <p
                className="print-care-summary"
                style={{
                  fontSize: 17,
                  color: BONE_WHITE,
                  opacity: 0.78,
                  fontStyle: "italic",
                  marginTop: 0,
                  marginBottom: 24,
                }}
              >
                {s.summary}
              </p>

              <ul
                className="print-care-list"
                style={{
                  margin: 0,
                  padding: 0,
                  listStyle: "none",
                  fontSize: 16,
                  lineHeight: 1.7,
                  color: BONE_WHITE,
                }}
              >
                {s.bullets.map((bullet, j) => (
                  <li
                    key={j}
                    style={{
                      marginBottom: 12,
                      paddingLeft: 20,
                      position: "relative",
                    }}
                  >
                    <span
                      className="print-care-bullet"
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        color: BLEED_RED_BRIGHT,
                        fontWeight: 700,
                      }}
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
      <section
        className="no-print"
        style={{ padding: "60px 20px", background: BLEED_RED, color: BONE_WHITE }}
      >
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 5vw, 56px)",
              margin: 0,
              marginBottom: 16,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
            }}
          >
            Questions? Worried?
          </h2>
          <p style={{ fontSize: 18, lineHeight: 1.6, margin: 0, marginBottom: 24, opacity: 0.95 }}>
            We&rsquo;d rather hear from you than have you second-guessing your healing. Call or message us — quick answers, no judgment.
          </p>
          <a
            href={telLink()}
            style={{
              display: "inline-block",
              padding: "16px 32px",
              background: BONE_WHITE,
              color: INK_BLACK,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              textDecoration: "none",
              border: `2px solid ${BONE_WHITE}`,
            }}
          >
            Call {SHOP.phone.display}
          </a>
        </div>
      </section>

      {/* Bottom nav to portfolio */}
      <section
        className="no-print"
        style={{
          padding: "60px 20px",
          background: BONE_WHITE,
          color: INK_BLACK,
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <p
            style={{
              fontSize: 14,
              opacity: 0.72,
              margin: 0,
              marginBottom: 8,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              fontWeight: 700,
            }}
          >
            Next up
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 5vw, 56px)",
              margin: 0,
              marginBottom: 16,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
            }}
          >
            Plan your next piece
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.6, margin: 0, marginBottom: 32, opacity: 0.8 }}>
            Browse our portfolio of work, then book a free consultation. Walk-ins welcome, {formatUSD(DEPOSIT_MIN)} deposit locks your slot.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            <Link href="/portfolio" className="btn-primary">
              See Portfolio
            </Link>
            <Link href="/book" className="btn-secondary">
              Book a Session
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
