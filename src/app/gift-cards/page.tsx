/**
 * Gift Cards - /gift-cards.
 *
 * Bespoke typographic obsidian gift certificate visual card + physical in-studio
 * pickup details at Johnstown Galleria, plus an env-gated online e-gift button
 * rendered ONLY when NEXT_PUBLIC_GIFT_CARD_URL passes isValidGiftCardUrl().
 */

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Gift, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import OpenStatusBadge from "@/components/OpenStatusBadge";
import PageHeader from "@/components/PageHeader";
import { SHOP_HOURS_SUMMARY } from "@/data/guides";
import {
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  POLICIES,
  SHOP,
} from "@/lib/constants";
import { isValidGiftCardUrl } from "@/lib/gift-cards";
import { buildMetadata } from "@/lib/metadata";
import { cleanPunctuation, formatUSD, mapsLink, telLink } from "@/lib/utils";

const HOURS_TEXT = cleanPunctuation(SHOP_HOURS_SUMMARY);

export const metadata = buildMetadata({
  title: "Tattoo Gift Cards in Johnstown, PA",
  description: `Physical tattoo gift certificates at ${SHOP.name} in ${SHOP.address.mall}, ${SHOP.address.city}, ${SHOP.address.state}. Choose any amount from ${formatUSD(DEPOSIT_MIN)} up, usable toward deposits or full sessions, and never expire.`,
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
    body: `Good anytime we are open at ${SHOP.address.mall}, with no rush dates, seasonal cutoffs, or dormancy fees.`,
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
      <PageHeader
        eyebrow="In-Studio Certificates"
        headline="Gift Cards"
        description={`Any amount from ${formatUSD(DEPOSIT_MIN)} up. Usable toward deposits or full custom pieces, and they never expire.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Gift Cards", href: "/gift-cards" },
        ]}
        actions={
          <>
            <a href="#pickup-details" className="btn-primary whitespace-nowrap">
              Pickup Details
            </a>
            <Link href="/book" className="btn-secondary whitespace-nowrap">
              Book Now
            </Link>
          </>
        }
      />

      {/* Bespoke typographic certificate visual + pickup / env-gated online card */}
      <section className="bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Typographic Obsidian Gift Certificate Card (zero fake checkout) */}
            <div className="lg:col-span-6">
              <div className="relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl border border-white/20 bg-surface p-7 sm:p-9">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.18),transparent_58%)]"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-surface-raised font-display text-lg font-bold tracking-tight text-ink-primary">
                      BI
                    </span>
                    <div>
                      <div className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ink-primary">
                        {SHOP.legal}
                      </div>
                      <div className="font-mono text-xs text-ink-muted">
                        Official gift certificate
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border border-accent/40 bg-accent/15 px-3 py-1 font-mono text-xs font-medium text-accent-text">
                    <Gift size={14} weight="regular" aria-hidden="true" />
                    <span>{formatUSD(DEPOSIT_MIN)}+</span>
                  </span>
                </div>

                <div className="relative my-8 space-y-2">
                  <p className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
                    Custom Ink,{" "}
                    <span className="text-accent-text">Built to Stay.</span>
                  </p>
                  <p className="m-0 max-w-[42ch] text-sm leading-relaxed text-ink-secondary">
                    Redeemable toward booking deposits, walk-in sessions, custom black &amp; grey, color work, or coverups.
                  </p>
                </div>

                <div className="relative flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-5">
                  <div>
                    <div className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                      Studio Location
                    </div>
                    <div className="mt-1 text-sm font-medium text-ink-primary">
                      {SHOP.address.mall}, {SHOP.address.city}, {SHOP.address.state}
                    </div>
                  </div>
                  <div className="font-mono text-xs text-ink-secondary">
                    Never expires
                  </div>
                </div>
              </div>
            </div>

            {/* Pickup details + env-gated online e-gift button */}
            <div className="flex flex-col gap-5 lg:col-span-6">
              <article className="flex flex-1 flex-col gap-4 rounded-2xl border border-white/15 bg-surface p-7">
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  In-Studio Pickup
                </div>
                <h2 className="m-0 font-display text-2xl font-bold tracking-[-0.02em] text-ink-primary sm:text-3xl">
                  Pick up at the Galleria front desk
                </h2>
                <p className="m-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  Stop in at {SHOP.address.mall} ({HOURS_TEXT}), choose any dollar amount from {formatUSD(DEPOSIT_MIN)} up, and walk out with a signed physical gift certificate ready to hand over.
                </p>
                <ol className="m-0 flex list-none flex-col gap-3 p-0 text-sm leading-relaxed text-ink-primary">
                  {[
                    `Visit ${SHOP.address.mall} during open hours (${HOURS_TEXT}).`,
                    `Choose any amount from ${formatUSD(DEPOSIT_MIN)} up (${POLICIES.paymentMethods.replace(/^C/, "c")}).`,
                    "Take home your signed physical certificate, good anytime with no expiration.",
                  ].map((step, i) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 bg-surface-raised font-mono text-xs font-semibold text-accent-text">
                        0{i + 1}
                      </span>
                      <span className="text-ink-secondary">{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-auto flex flex-wrap gap-3 pt-2">
                  <a
                    href={mapsLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary whitespace-nowrap"
                  >
                    <span>Get Directions</span>
                    <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                  </a>
                  <a href={telLink()} className="btn-secondary whitespace-nowrap">
                    <Phone size={16} weight="regular" aria-hidden="true" />
                    <span>Call {SHOP.phone.display}</span>
                  </a>
                </div>
              </article>

              {isValidGiftCardUrl(giftCardUrl) && (
                <article className="flex flex-col gap-3 rounded-2xl border border-accent/40 bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                      Digital E-Gift Card
                    </div>
                    <p className="mt-1 mb-0 text-sm text-ink-secondary">
                      Buying from out of town? Send an official {SHOP.name} e-gift card online.
                    </p>
                  </div>
                  <a
                    href={giftCardUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary shrink-0 whitespace-nowrap"
                  >
                    <span>Buy E-Gift Card Online</span>
                    <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                  </a>
                </article>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Gift certificate terms */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              Certificate details
            </h2>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
              No hidden fees and no confusing fine print, just studio credit toward real work.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TERMS_CARDS.map((card) => (
              <div
                key={card.eyebrow}
                className="flex flex-col gap-2.5 rounded-2xl border border-white/10 bg-surface p-6"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  {card.eyebrow}
                </div>
                <div className="font-mono text-2xl font-bold leading-tight text-ink-primary">
                  {card.value}
                </div>
                <p className="m-0 text-sm leading-relaxed text-ink-secondary">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where & when to pick up */}
      <section
        id="pickup-details"
        className="scroll-mt-24 border-t border-white/10 bg-canvas py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
                <MapPin size={15} weight="regular" aria-hidden="true" />
                <span>Location</span>
              </div>
              <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
                Where to pick up
              </h2>
              <p className="mt-3 mb-0 max-w-[56ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
                Find us inside {SHOP.address.mall} at {fullAddress}. Call ahead if you would like to confirm a quick stop-in.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/pricing" className="btn-secondary whitespace-nowrap">
                  <span>See Starting Prices</span>
                  <ArrowRight size={15} weight="regular" aria-hidden="true" />
                </Link>
                <Link href="/flash" className="btn-secondary whitespace-nowrap">
                  <span>Walk-Ins &amp; Flash</span>
                  <ArrowRight size={15} weight="regular" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-surface p-6 sm:p-7 lg:col-span-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h3 className="m-0 font-display text-2xl font-bold tracking-[-0.01em] text-ink-primary">
                  Shop Hours
                </h3>
                <OpenStatusBadge />
              </div>
              <ul className="m-0 list-none divide-y divide-white/10 p-0 text-sm">
                {SHOP.hours.map((h) => {
                  const cleanHours = cleanPunctuation(h.hours);
                  return (
                    <li
                      key={h.day}
                      className="flex items-center justify-between gap-4 py-2.5"
                    >
                      <span className="text-ink-secondary">{h.day}</span>
                      <span
                        className={`font-mono text-xs ${
                          cleanHours === "Closed"
                            ? "text-ink-muted"
                            : "font-semibold text-ink-primary"
                        }`}
                      >
                        {cleanHours}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/15 bg-surface p-8 text-center sm:p-10">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              Not sure what amount to pick?
            </h2>
            <p className="mx-auto mt-3 mb-0 max-w-[56ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
              A {formatUSD(DEPOSIT_MIN)} certificate covers a full booking deposit. Give us a call and we will help ballpark a custom or coverup piece before you grab one.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a href={telLink()} className="btn-primary whitespace-nowrap">
                <Phone size={16} weight="regular" aria-hidden="true" />
                <span>Call {SHOP.phone.display}</span>
              </a>
              <Link href="/contact" className="btn-secondary whitespace-nowrap">
                Contact the Shop
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
