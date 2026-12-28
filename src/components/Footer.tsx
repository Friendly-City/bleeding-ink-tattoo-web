/**
 * Footer - Architectural Obsidian Atelier 4-column footer.
 * Server Component with live hours status, all 14 Explore links, socials, and memorial tagline.
 */

import Link from "next/link";
import {
  ArrowUpRight,
  FacebookLogo,
  InstagramLogo,
  MapPin,
  Phone,
  ThreadsLogo,
} from "@phosphor-icons/react/dist/ssr";
import { SHOP } from "@/lib/constants";
import { mapsLink, telLink } from "@/lib/utils";
import OpenStatusBadge from "@/components/OpenStatusBadge";

const EXPLORE_LINKS = [
  { href: "/artists", label: "Artists" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/flash", label: "Flash & Walk-Ins" },
  { href: "/services", label: "Services" },
  { href: "/coverups", label: "Coverups" },
  { href: "/pricing", label: "Pricing" },
  { href: "/gift-cards", label: "Gift Cards" },
  { href: "/aftercare", label: "Aftercare" },
  { href: "/guides", label: "Guides" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/book", label: "Book a session" },
  { href: "/legal", label: "Privacy & Terms" },
] as const;

const SOCIAL_LINKS = [
  { href: SHOP.social.instagram, label: "Instagram", Icon: InstagramLogo },
  { href: SHOP.social.facebook, label: "Facebook", Icon: FacebookLogo },
  { href: SHOP.social.threads, label: "Threads", Icon: ThreadsLogo },
] as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-white/10 bg-canvas text-ink-primary">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Studio identity & directions */}
          <div>
            <Link
              href="/"
              className="inline-block font-display text-2xl font-bold uppercase tracking-[-0.03em] text-ink-primary no-underline"
            >
              Bleeding <span className="text-accent-text">Ink</span>
            </Link>

            <div className="mt-4 space-y-1 text-sm leading-relaxed text-ink-secondary">
              <div className="font-medium text-ink-primary">{SHOP.address.mall}</div>
              <div>
                {SHOP.address.street}
                {SHOP.address.suite ? `, ${SHOP.address.suite}` : ""}
              </div>
              <div>
                {SHOP.address.city}, {SHOP.address.state} {SHOP.address.zip}
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2.5 text-sm">
              <a
                href={telLink()}
                className="inline-flex items-center gap-2 font-mono font-medium text-ink-primary no-underline transition-colors hover:text-accent-text"
              >
                <Phone size={16} weight="regular" aria-hidden="true" className="text-accent-text" />
                <span>{SHOP.phone.display}</span>
              </a>

              <a
                href={mapsLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink-secondary no-underline transition-colors hover:text-ink-primary"
              >
                <MapPin size={16} weight="regular" aria-hidden="true" className="text-ink-muted" />
                <span>Get Directions</span>
                <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Hours */}
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <h3 className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                Hours
              </h3>
              <OpenStatusBadge />
            </div>

            <ul className="m-0 list-none space-y-2 p-0 font-mono text-xs sm:text-sm">
              {SHOP.hours.map((h) => {
                const isClosed = h.hours === "Closed";
                return (
                  <li
                    key={h.day}
                    className={`flex items-center justify-between gap-4 ${
                      isClosed ? "text-ink-muted" : "text-ink-secondary"
                    }`}
                  >
                    <span>{h.day}</span>
                    <span className={isClosed ? "font-normal" : "font-medium text-ink-primary"}>
                      {h.hours}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Explore (all 14 routes) */}
          <div>
            <h3 className="m-0 mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              Explore
            </h3>
            <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-2 p-0 text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ink-secondary no-underline transition-colors hover:text-ink-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Socials & Book */}
          <div>
            <h3 className="m-0 mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              Follow
            </h3>
            <ul className="m-0 list-none space-y-2.5 p-0 text-sm">
              {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-ink-secondary no-underline transition-colors hover:text-ink-primary"
                  >
                    <Icon size={16} weight="regular" aria-hidden="true" className="text-ink-muted" />
                    <span>{label}</span>
                    <ArrowUpRight size={14} weight="regular" aria-hidden="true" className="text-ink-muted" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <Link
                href="/book"
                className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold tracking-tight text-white no-underline transition-all duration-150 hover:bg-accent-hover active:scale-[0.98]"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar - copyright + memorial */}
        <div className="flex flex-col items-start justify-between gap-4 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <div>
            &copy; {year} {SHOP.legal}. All rights reserved.
          </div>
          <div className="font-display text-sm font-semibold tracking-[0.04em] text-ink-primary">
            {SHOP.memorialTagline}
          </div>
        </div>
      </div>
    </footer>
  );
}
