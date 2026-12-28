"use client";

/**
 * MobileStickyCTA - floating frosted bottom pill dock visible on mobile (< 768px).
 * Zero scroll listeners. Hidden on /book and in print.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Images, Phone } from "@phosphor-icons/react";
import { SHOP } from "@/lib/constants";
import { telLink } from "@/lib/utils";

export default function MobileStickyCTA() {
  const pathname = usePathname();

  if (pathname === "/book") return null;

  return (
    <nav
      aria-label="Mobile quick actions"
      className="mobile-sticky-cta no-print fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center gap-1.5 rounded-full border border-white/15 bg-surface/90 p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl">
        <a
          href={telLink()}
          aria-label={`Call ${SHOP.phone.display}`}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/40 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-ink-primary no-underline transition-colors hover:border-white/60 hover:bg-white/10"
        >
          <Phone size={15} weight="regular" aria-hidden="true" />
          <span>Call</span>
        </a>

        <Link
          href="/portfolio"
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full px-3.5 py-2.5 text-xs font-semibold text-ink-primary no-underline transition-colors hover:bg-white/10"
        >
          <Images size={15} weight="regular" aria-hidden="true" />
          <span>Work</span>
        </Link>

        <Link
          href="/book"
          className="flex-1 whitespace-nowrap rounded-full bg-accent px-4 py-2.5 text-center text-xs font-semibold tracking-tight text-white no-underline transition-all duration-150 hover:bg-accent-hover active:scale-[0.98]"
        >
          Book Now
        </Link>
      </div>
    </nav>
  );
}
