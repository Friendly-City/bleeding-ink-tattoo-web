/**
 * Portfolio - /portfolio.
 *
 * Showcases verified pieces in src/data/portfolio.ts with style + body placement
 * filters, URL query param sync, and accessible frosted PortfolioLightbox.
 */

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/PageHeader";
import PortfolioGrid from "@/components/PortfolioGrid";
import { DEPOSIT_MIN, DEPOSIT_POLICY, SHOP } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { formatUSD } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Browse recent tattoos by Isiah Jackson at Bleeding Ink in Johnstown, PA. Filter by style or body placement across black & grey, color work, blackwork, fine line, and coverups.",
  path: "/portfolio",
  image: "/og/portfolio.png",
  keywords: [
    "tattoo portfolio johnstown pa",
    "black and grey tattoos johnstown",
    "color tattoos johnstown",
    "blackwork tattoos",
    "tattoo coverup portfolio",
  ],
});

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        headline="The Studio Collection"
        description={`Real tattoos inked by ${SHOP.owner} at ${SHOP.address.mall}. Filter by style or body placement, and tap any piece to inspect detail up close.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio", href: "/portfolio" },
        ]}
      />

      <section className="bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <PortfolioGrid />
        </div>
      </section>

      <section className="border-t border-white/10 bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/10 bg-surface p-8 text-center sm:p-12">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] leading-[1.08] text-ink-primary sm:text-4xl">
              See something that fits your vision?
            </h2>
            <p className="mx-auto mt-4 max-w-[58ch] text-base leading-relaxed text-ink-secondary">
              Bring your idea or let us shape it together. Consultations are always free, walk-ins are welcome, and a{" "}
              <span className="font-mono text-ink-primary">
                {formatUSD(DEPOSIT_MIN)}
              </span>{" "}
              {DEPOSIT_POLICY} deposit secures your session.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/book" className="btn-primary">
                <span>Book Now</span>
                <ArrowRight size={16} weight="regular" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="btn-secondary border-white/40 hover:border-white/60"
              >
                Ask a Question
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
