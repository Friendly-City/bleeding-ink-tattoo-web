/**
 * Artists index - /artists.
 */

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import ArtistCard from "@/components/ArtistCard";
import PageHeader from "@/components/PageHeader";
import { ARTISTS } from "@/data/artists";
import { SHOP } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Our Artists",
  description:
    "Meet the artists at Bleeding Ink Tattooing in Johnstown, PA. Custom tattoos, black & grey, coverups, and color work inside the Johnstown Galleria.",
  path: "/artists",
  image: "/og/artists.png",
});

export default function ArtistsPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Team"
        headline="Artists"
        description="Custom work, black & grey, coverups, and color. Pick the artist who fits your idea."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Artists", href: "/artists" },
        ]}
      />

      <section className="bg-canvas py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <h2 className="m-0 font-display text-2xl font-bold tracking-[-0.02em] text-ink-primary sm:text-3xl">
              {ARTISTS.length} artists working out of {SHOP.address.mall}
            </h2>
            <p className="mt-2 mb-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Tap a profile to explore specialties, background, and recent studio work.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {ARTISTS.map((artist) => (
              <ArtistCard key={artist.slug} artist={artist} />
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="m-0 font-display text-xl font-bold tracking-[-0.02em] text-ink-primary sm:text-2xl">
                Not sure who fits your piece?
              </h2>
              <p className="mt-1.5 mb-0 max-w-[60ch] text-sm leading-relaxed text-ink-secondary">
                Select no preference in our consultation form and we will match your idea with the right artist.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/book" className="btn-primary">
                <span>Book Now</span>
                <ArrowRight size={16} weight="regular" aria-hidden="true" />
              </Link>
              <Link
                href="/portfolio"
                className="btn-secondary border-white/40 hover:border-white/60"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
