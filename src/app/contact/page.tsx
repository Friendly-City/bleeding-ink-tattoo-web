/**
 * Contact - /contact.
 *
 * Two-column Obsidian Atelier layout:
 * - Left: elevated contact form card (client component + server action)
 * - Right: studio address, clickable phone, live OpenStatusBadge + hours card, and dark-styled Google Map
 */

import { ArrowUpRight, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import OpenStatusBadge from "@/components/OpenStatusBadge";
import PageHeader from "@/components/PageHeader";
import { OG_IMAGE, POLICIES, SHOP } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { cleanPunctuation, mapsEmbedUrl, mapsLink, telLink } from "@/lib/utils";
import ContactForm from "./ContactForm";

export const metadata = buildMetadata({
  title: "Contact",
  description: `Get in touch with Bleeding Ink in Johnstown, PA. Call ${SHOP.phone.display}, view hours and directions at the ${SHOP.address.mall}, or send a consultation message.`,
  path: "/contact",
  image: OG_IMAGE,
});

export default function ContactPage() {
  const responseWindow = cleanPunctuation(POLICIES.responseSla);

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        headline="Get in Touch"
        description={`Free consultation, no obligation. Drop a message or call the shop and we will get back within ${responseWindow}.`}
        badge={<OpenStatusBadge />}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ]}
      />

      <section className="bg-canvas py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: elevated obsidian contact form */}
            <div className="rounded-2xl border border-white/15 bg-surface p-6 sm:p-8 lg:col-span-7">
              <div className="mb-6 border-b border-white/10 pb-5">
                <h2 className="m-0 font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
                  Send a message
                </h2>
                <p className="mt-2 mb-0 text-sm leading-relaxed text-ink-secondary">
                  The more detail you share on style, size, placement, or questions, the faster we can send a useful reply.
                </p>
              </div>
              <ContactForm />
            </div>

            {/* Right: studio info, hours card, and dark-styled Google Map */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-surface p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <h2 className="m-0 font-display text-xl font-bold tracking-tight text-ink-primary sm:text-2xl">
                    Visit or Call
                  </h2>
                  <OpenStatusBadge />
                </div>

                {/* Address */}
                <div className="mt-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                    Address
                  </div>
                  <div className="mt-2 space-y-0.5 text-base leading-relaxed text-ink-secondary">
                    <div className="font-semibold text-ink-primary">{SHOP.address.mall}</div>
                    <div>
                      {SHOP.address.street}
                      {SHOP.address.suite ? `, ${SHOP.address.suite}` : ""}
                    </div>
                    <div>
                      {SHOP.address.city}, {SHOP.address.state} {SHOP.address.zip}
                    </div>
                  </div>
                  <a
                    href={mapsLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-accent-text no-underline transition-colors hover:text-ink-primary"
                  >
                    <MapPin size={15} weight="regular" aria-hidden="true" />
                    <span>Open in Google Maps</span>
                    <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                  </a>
                </div>

                {/* Phone */}
                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                    Phone
                  </div>
                  <a
                    href={telLink()}
                    className="mt-2 inline-flex items-center gap-2.5 font-mono text-2xl font-bold tracking-tight text-ink-primary no-underline transition-colors hover:text-accent-text sm:text-3xl"
                    aria-label={`Call Bleeding Ink at ${SHOP.phone.display}`}
                  >
                    <Phone size={22} weight="regular" aria-hidden="true" className="text-accent-text" />
                    <span>{SHOP.phone.display}</span>
                  </a>
                </div>

                {/* Hours */}
                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                    Hours
                  </div>
                  <ul className="m-0 list-none divide-y divide-white/8 p-0 text-sm">
                    {SHOP.hours.map((h) => {
                      const isClosed = h.hours === "Closed";
                      return (
                        <li
                          key={h.day}
                          className="flex items-center justify-between gap-4 py-2"
                        >
                          <span className="font-medium text-ink-primary">{h.day}</span>
                          <span
                            className={`font-mono text-xs sm:text-sm ${
                              isClosed ? "text-ink-muted" : "text-ink-secondary"
                            }`}
                          >
                            {cleanPunctuation(h.hours)}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              {/* Dark-styled Google Maps embed */}
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-surface">
                <iframe
                  src={mapsEmbedUrl()}
                  width="100%"
                  height="260"
                  className="block w-full border-0 [filter:grayscale(0.35)_invert(0.92)_hue-rotate(180deg)_contrast(0.95)]"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map showing ${SHOP.address.mall} location`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
