/**
 * Gift Cards — /gift-cards.
 *
 * Explains physical in-studio gift certificates available inside the Johnstown
 * Galleria (any amount from DEPOSIT_MIN up, usable toward deposits or full
 * pieces, never expire) plus an env-gated online e-gift button rendered ONLY
 * when NEXT_PUBLIC_GIFT_CARD_URL passes isValidGiftCardUrl().
 */

import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import Hero from "@/components/Hero";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHeading from "@/components/SectionHeading";
import OpenStatusBadge from "@/components/OpenStatusBadge";
import { SHOP_HOURS_SUMMARY } from "@/data/guides";
import { isValidGiftCardUrl } from "@/lib/gift-cards";
import {
  ASH_GRAY,
  BLEED_RED,
  BLEED_RED_BRIGHT,
  BONE_WHITE,
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  GOLD,
  INK_BLACK,
  POLICIES,
  SHOP,
} from "@/lib/constants";
import { formatUSD, mapsLink, telLink } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Tattoo Gift Cards in Johnstown, PA",
  description: `Physical tattoo gift certificates at ${SHOP.name} in ${SHOP.address.mall}, ${SHOP.address.city}, ${SHOP.address.state}. Choose any amount from ${formatUSD(DEPOSIT_MIN)} up — usable toward deposits or full sessions, never expire.`,
  path: "/gift-cards",
  image: "/og/services.png",
  keywords: [
    "tattoo gift card johnstown pa",
    "tattoo gift certificate johnstown galleria",
    "bleeding ink gift card",
    "tattoo gift cambria county",
  ],
});

const TERMS_CARDS = [
  {
    eyebrow: "Minimum Amount",
    value: `${formatUSD(DEPOSIT_MIN)}+`,
    body: `Start at the exact ${formatUSD(DEPOSIT_MIN)} ${DEPOSIT_POLICY} deposit amount or load any higher dollar figure toward a full piece.`,
  },
  {
    eyebrow: "Expiration",
    value: "Never Expires",
    body: `Good anytime we're open at ${SHOP.address.mall} — no rush dates, seasonal cutoffs, or dormancy fees.`,
  },
  {
    eyebrow: "How It Applies",
    value: "Deposits or Ink",
    body: "Redeem toward a booking deposit, walk-in flash, custom black & grey, saturated color work, or coverup sessions.",
  },
  {
    eyebrow: "Redemption Rule",
    value: POLICIES.minAgeShort,
    body: `${POLICIES.minAge}. Anyone can buy a certificate as a gift, and the recipient brings valid photo ID to their session.`,
  },
] as const;

export default function GiftCardsPage() {
  const giftCardUrl = process.env.NEXT_PUBLIC_GIFT_CARD_URL;
  const fullAddress = `${SHOP.address.street}, ${SHOP.address.city}, ${SHOP.address.state} ${SHOP.address.zip}`;

  return (
    <>
      <Hero
        variant="compact"
        eyebrow={`${SHOP.address.mall} · In-Studio Certificates`}
        headline="GIFT CARDS"
        tagline={`Any amount from ${formatUSD(DEPOSIT_MIN)} up. Usable toward deposits or full pieces — never expires.`}
        primaryCta={{ href: "#pickup-details", label: "Pickup Details" }}
        secondaryCta={{ href: "/book", label: "Book a Session" }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Gift Cards", href: "/gift-cards" },
        ]}
      />

      {/* Primary option(s): In-studio certificate + env-gated online e-gift */}
      <section style={{ background: BONE_WHITE, color: INK_BLACK, padding: "72px 24px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <SectionHeading
            surface="light"
            eyebrow="Give Ink That Lasts"
            heading="Pick up in person"
            body={`Physical gift certificates are ready at our front desk inside ${SHOP.address.mall} during open hours (${SHOP_HOURS_SUMMARY}).`}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
              gap: 24,
            }}
          >
            {/* In-studio physical card */}
            <article
              style={{
                background: "#FFFFFF",
                border: `2px solid ${BLEED_RED}`,
                padding: 32,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  color: BLEED_RED,
                }}
              >
                In-Studio Certificate
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 34,
                  textTransform: "uppercase",
                  letterSpacing: "-0.01em",
                  lineHeight: 1.02,
                  margin: 0,
                }}
              >
                Any amount from {formatUSD(DEPOSIT_MIN)} up
              </h3>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: ASH_GRAY }}>
                Stop in at {SHOP.address.mall} ({SHOP_HOURS_SUMMARY}), choose your exact dollar amount, and walk out with a physical gift certificate ready to hand over. Accepted toward deposits, walk-ins, and custom sessions — never expires.
              </p>
              <div style={{ fontSize: 14, color: INK_BLACK, lineHeight: 1.6 }}>
                <strong>Accepted payment:</strong> {POLICIES.paymentMethods}
              </div>
              <div style={{ marginTop: "auto", paddingTop: 8, display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a
                  href={mapsLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ fontSize: 13, padding: "12px 20px" }}
                >
                  Get Directions ↗
                </a>
                <a
                  href={telLink()}
                  className="btn-secondary"
                  style={{ fontSize: 13, padding: "12px 20px" }}
                >
                  Call {SHOP.phone.display}
                </a>
              </div>
            </article>

            {/* Right card: env-gated online checkout OR clean pickup steps */}
            {isValidGiftCardUrl(giftCardUrl) ? (
              <article
                style={{
                  background: "#FFFFFF",
                  border: "1px solid rgba(10, 10, 10, 0.16)",
                  padding: 32,
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.14em",
                    color: BLEED_RED,
                  }}
                >
                  Digital E-Gift Card
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 34,
                    textTransform: "uppercase",
                    letterSpacing: "-0.01em",
                    lineHeight: 1.02,
                    margin: 0,
                  }}
                >
                  Send one online
                </h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: ASH_GRAY }}>
                  Buying from out of town or need a last-minute gift? Purchase an official {SHOP.name} e-gift card through our secure online checkout partner. Opens in a new tab.
                </p>
                <div style={{ marginTop: "auto", paddingTop: 8 }}>
                  <a
                    href={giftCardUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ fontSize: 14, padding: "14px 24px" }}
                  >
                    Buy E-Gift Card Online ↗
                  </a>
                </div>
              </article>
            ) : (
              <article
                style={{
                  background: "#FFFFFF",
                  border: "1px solid rgba(10, 10, 10, 0.16)",
                  padding: 32,
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.14em",
                    color: BLEED_RED,
                  }}
                >
                  How Pickup Works
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 32,
                    textTransform: "uppercase",
                    letterSpacing: "-0.01em",
                    lineHeight: 1.02,
                    margin: 0,
                  }}
                >
                  3 quick steps
                </h3>
                <ol
                  style={{
                    margin: 0,
                    padding: 0,
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                    fontSize: 15,
                    lineHeight: 1.55,
                    color: INK_BLACK,
                  }}
                >
                  {[
                    `Drop by ${SHOP.address.mall} during open hours (${SHOP_HOURS_SUMMARY}).`,
                    `Pick any amount from ${formatUSD(DEPOSIT_MIN)} up (${POLICIES.paymentMethods.replace(/^C/, "c")}).`,
                    "Take home your signed physical certificate — good anytime, never expires.",
                  ].map((step, i) => (
                    <li key={step} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <span
                        style={{
                          flexShrink: 0,
                          width: 26,
                          height: 26,
                          background: BLEED_RED,
                          color: BONE_WHITE,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 12,
                          fontWeight: 700,
                        }}
                      >
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </article>
            )}
          </div>
        </div>
      </section>

      {/* Gift certificate terms (pure INK_BLACK border-only cards for WCAG AA) */}
      <section style={{ background: INK_BLACK, color: BONE_WHITE, padding: "72px 24px" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <SectionHeading
            surface="dark"
            eyebrow="Good To Know"
            heading="Certificate details"
            body="No hidden fees, no confusing fine print — just credit toward real work at the shop."
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: 20,
            }}
          >
            {TERMS_CARDS.map((card) => (
              <div
                key={card.eyebrow}
                style={{
                  background: INK_BLACK,
                  border: "1px solid rgba(245, 241, 232, 0.18)",
                  padding: 28,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.14em",
                    color: BLEED_RED_BRIGHT,
                  }}
                >
                  {card.eyebrow}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 32,
                    lineHeight: 1.05,
                    color: GOLD,
                    textTransform: "uppercase",
                  }}
                >
                  {card.value}
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: 14,
                    lineHeight: 1.6,
                    color: "rgba(245, 241, 232, 0.85)",
                  }}
                >
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where & when to pick up */}
      <section
        id="pickup-details"
        style={{
          background: BONE_WHITE,
          color: INK_BLACK,
          padding: "72px 24px",
          scrollMarginTop: 80,
        }}
      >
        <div
          style={{
            maxWidth: 1120,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(290px, 100%), 1fr))",
            gap: 40,
            alignItems: "start",
          }}
        >
          <div>
            <SectionHeading
              surface="light"
              eyebrow="Location"
              heading="Where to pick up"
              body={`Find us inside ${SHOP.address.mall} at ${fullAddress}. Call ahead if you'd like to confirm a quick stop-in.`}
            />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: -20 }}>
              <Link href="/pricing" className="btn-secondary" style={{ fontSize: 13, padding: "12px 20px" }}>
                See Starting Prices
              </Link>
              <Link href="/flash" className="btn-secondary" style={{ fontSize: 13, padding: "12px 20px" }}>
                Walk-Ins &amp; Flash
              </Link>
            </div>
          </div>

          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid rgba(10, 10, 10, 0.14)",
              padding: 28,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                justifyContent: "space-between",
                gap: 10,
                marginBottom: 18,
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 24,
                  textTransform: "uppercase",
                  margin: 0,
                  color: INK_BLACK,
                }}
              >
                Shop Hours
              </h3>
              <OpenStatusBadge />
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: 15, lineHeight: 2 }}>
              {SHOP.hours.map((h) => (
                <li
                  key={h.day}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 16,
                    borderBottom: "1px solid rgba(10, 10, 10, 0.08)",
                    color: h.hours === "Closed" ? ASH_GRAY : INK_BLACK,
                  }}
                >
                  <span>{h.day}</span>
                  <span style={{ fontWeight: h.hours === "Closed" ? 400 : 700 }}>{h.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{ background: INK_BLACK, padding: "72px 24px" }}>
        <div
          style={{
            maxWidth: 880,
            margin: "0 auto",
            padding: "44px 28px",
            background: BLEED_RED,
            color: BONE_WHITE,
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(34px, 5vw, 52px)",
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              lineHeight: 0.96,
              margin: 0,
              marginBottom: 14,
            }}
          >
            Not sure what amount to pick?
          </h2>
          <p
            style={{
              fontSize: 17,
              lineHeight: 1.6,
              margin: "0 auto 28px",
              maxWidth: 620,
              color: "rgba(245, 241, 232, 0.94)",
            }}
          >
            A {formatUSD(DEPOSIT_MIN)} certificate covers a full booking deposit. Give us a call and we&rsquo;ll help ballpark a custom or coverup piece before you grab one.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
            <a
              href={telLink()}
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
                border: `2px solid ${BONE_WHITE}`,
              }}
            >
              Call {SHOP.phone.display}
            </a>
            <Link
              href="/contact"
              style={{
                display: "inline-block",
                padding: "14px 28px",
                background: "transparent",
                color: BONE_WHITE,
                fontWeight: 700,
                textTransform: "uppercase",
                textDecoration: "none",
                fontSize: 14,
                letterSpacing: "0.02em",
                border: `2px solid ${BONE_WHITE}`,
              }}
            >
              Contact the Shop
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
