/**
 * Pricing — /pricing
 *
 * Honest starting prices per service + $65 non-refundable deposit + free consultations.
 * No published hourly rates; final quotes are always given at the consultation.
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
  INK_BLACK,
  OG_IMAGE,
  POLICIES,
} from "@/lib/constants";
import { formatUSD } from "@/lib/utils";
import { SERVICES } from "@/data/services";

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
      <Hero
        variant="compact"
        eyebrow="Pricing"
        headline="HONEST PRICING"
        tagline="No hidden hourly surprises. Free consultation first — you know the price before any ink goes down."
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Pricing", href: "/pricing" },
        ]}
      />

      {/* Three pillars — deposit · consultation · quote */}
      <section style={{ background: BONE_WHITE, color: INK_BLACK, padding: "72px 24px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
            <div style={{ padding: 24, border: `2px solid ${BLEED_RED}` }}>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: BLEED_RED, marginBottom: 8 }}>
                Deposit
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 40, lineHeight: 1 }}>
                {formatUSD(DEPOSIT_MIN)}
              </div>
              <div style={{ fontSize: 13, opacity: 0.85, marginTop: 8 }}>
                Non-refundable. Comes off your final tattoo price.
              </div>
            </div>

            <div style={{ padding: 24, border: "2px solid rgba(10,10,10,0.15)" }}>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>
                Consultation
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 40, lineHeight: 1 }}>Free</div>
              <div style={{ fontSize: 13, opacity: 0.85, marginTop: 8 }}>
                Walk in or book ahead. No obligation to commit.
              </div>
            </div>

            <div style={{ padding: 24, border: "2px solid rgba(10,10,10,0.15)" }}>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>
                Custom Quote
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 32, lineHeight: 1.1 }}>By piece</div>
              <div style={{ fontSize: 13, opacity: 0.85, marginTop: 8 }}>
                Realistic quote at consultation. No surprise add-ons.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Starting prices per service */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px, 4vw, 40px)",
              textTransform: "uppercase",
              letterSpacing: "-0.01em",
              margin: 0,
              marginBottom: 16,
              color: BONE_WHITE,
            }}
          >
            Starting prices by service
          </h2>
          <p
            style={{
              color: BONE_WHITE,
              opacity: 0.8,
              maxWidth: 720,
              marginBottom: 40,
              fontSize: 16,
              lineHeight: 1.6,
            }}
          >
            These are ballpark starting points for simpler pieces. Anything with larger scale, dense detail, or multi-session color is quoted in person at your free consultation so there are never any surprises.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 24,
            }}
          >
            {SERVICES.filter((s) => s.startingPrice).map((s) => (
              <div
                key={s.slug}
                style={{
                  background: "rgba(245, 241, 232, 0.04)",
                  border: "1px solid rgba(245, 241, 232, 0.14)",
                  padding: 32,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: BLEED_RED_BRIGHT,
                  }}
                >
                  {s.name}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 36,
                    lineHeight: 1,
                    color: BONE_WHITE,
                    marginBottom: 8,
                  }}
                >
                  {s.startingPrice}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    color: BONE_WHITE,
                    opacity: 0.8,
                    lineHeight: 1.6,
                  }}
                >
                  {s.shortDescription}
                </div>
                {s.duration && (
                  <div style={{ fontSize: 12, opacity: 0.7, color: BONE_WHITE, marginTop: "auto", paddingTop: 8 }}>
                    Typical duration: {s.duration}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it actually works */}
      <section style={{ background: BONE_WHITE, color: INK_BLACK, padding: "80px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px, 4vw, 40px)",
              textTransform: "uppercase",
              letterSpacing: "-0.01em",
              margin: 0,
              marginBottom: 24,
            }}
          >
            How pricing actually works
          </h2>
          <div style={{ fontSize: 16, lineHeight: 1.7, color: INK_BLACK, opacity: 0.88 }}>
            <p style={{ margin: 0, marginBottom: 16 }}>
              <strong>We quote by the piece, not by a flat hourly chart.</strong> Tattoo pricing depends on size, detail,
              placement, color saturation, and whether we&rsquo;re working over existing ink. We show starting ranges above so
              you have a realistic floor, then confirm the exact number at your free consultation.
            </p>
            <p style={{ margin: 0, marginBottom: 16 }}>
              <strong>The {formatUSD(DEPOSIT_MIN)} deposit locks your chair time.</strong> It is {DEPOSIT_POLICY} and comes
              straight off your final balance at the session. Reschedule once for free with {POLICIES.rescheduleNoticeHours}+
              hours notice.
            </p>
            <p style={{ margin: 0, marginBottom: 16 }}>
              <strong>Touch-ups within {POLICIES.touchUpWindow} are free.</strong> Once ink heals, any light spot that needs
              attention is on us (with standard aftercare).
            </p>
            <p style={{ margin: 0, marginBottom: 16 }}>
              <strong>{POLICIES.paymentMethods} all accepted.</strong> Deposit at booking, balance at your session.
            </p>
          </div>

          <div style={{ marginTop: 40, paddingTop: 32, borderTop: "2px solid rgba(10,10,10,0.1)" }}>
            <p style={{ fontSize: 18, margin: 0, marginBottom: 16 }}>
              <strong>Walk-ins welcome.</strong> Stop in for a quick quote or small piece, or book ahead for custom sessions.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="/book" className="btn-primary">
                Book a free consultation
              </Link>
              <Link href="/services" className="btn-secondary">
                See all services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ-style quick answers */}
      <section style={{ padding: "60px 24px 80px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 28,
              textTransform: "uppercase",
              color: BONE_WHITE,
              margin: 0,
              marginBottom: 24,
            }}
          >
            Common pricing questions
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <FaqItem q="Why don't you post hourly rates?">
              Because every piece and placement is different. Flat hourly menus push clients to shop by speed instead of quality. We&rsquo;d rather give you an accurate piece quote during a free consultation.
            </FaqItem>
            <FaqItem q="Does the deposit go toward my tattoo?">
              Yes. The full {formatUSD(DEPOSIT_MIN)} deposit comes right off your final price at the session.
            </FaqItem>
            <FaqItem q="Is the deposit refundable?">
              No. The deposit reserves your artist&rsquo;s time and stencil prep. You can reschedule once at no charge with {POLICIES.rescheduleNoticeHours}+ hours notice; late cancellations or no-shows forfeit the deposit.
            </FaqItem>
            <FaqItem q="Do you have a shop minimum?">
              Session minimums vary slightly by placement and piece — small walk-in pieces typically start around {formatUSD(100)}–{formatUSD(150)}, and custom sessions start at {formatUSD(150)}+. We confirm your exact quote before tattooing.
            </FaqItem>
            <FaqItem q="Can I pay in installments?">
              We don&rsquo;t offer payment plans. The {formatUSD(DEPOSIT_MIN)} deposit secures your date, and the remaining balance is due at your session. Larger multi-session pieces are paid per session.
            </FaqItem>
          </div>
        </div>
      </section>
    </>
  );
}

function FaqItem({ q, children }: { q: string; children: React.ReactNode }) {
  return (
    <details
      style={{
        background: "rgba(245, 241, 232, 0.04)",
        border: "1px solid rgba(245, 241, 232, 0.14)",
        padding: 20,
      }}
    >
      <summary
        style={{
          color: BONE_WHITE,
          fontWeight: 700,
          fontSize: 16,
          cursor: "pointer",
          listStyle: "none",
        }}
      >
        {q}
      </summary>
      <div
        style={{
          color: BONE_WHITE,
          opacity: 0.84,
          fontSize: 15,
          lineHeight: 1.65,
          marginTop: 12,
        }}
      >
        {children}
      </div>
    </details>
  );
}
