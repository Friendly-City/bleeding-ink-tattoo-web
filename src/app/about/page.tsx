/**
 * About - /about.
 *
 * Editorial studio story paired with Isiah's studio photo, resident team
 * overview, shop principles, and Johnstown Galleria visit card.
 */

import Link from "next/link";
import { ArrowRight, MapPin } from "@phosphor-icons/react/dist/ssr";
import OptimizedPhoto from "@/components/OptimizedPhoto";
import PageHeader from "@/components/PageHeader";
import { ARTISTS } from "@/data/artists";
import { SHOP_HOURS_SUMMARY } from "@/data/guides";
import {
  OG_IMAGE,
  POLICIES,
  SHOP,
  STUDIO_IMAGE,
} from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { cleanPunctuation } from "@/lib/utils";

const HOURS_TEXT = cleanPunctuation(SHOP_HOURS_SUMMARY);

export const metadata = buildMetadata({
  title: "About",
  description: `About ${SHOP.name}, a custom tattoo studio inside the ${SHOP.address.mall}. Walk-ins welcome, free consultations, coverups our specialty. Owner and lead artist Isiah Jackson, apprentice artist Courtney Fetzer.`,
  path: "/about",
  image: OG_IMAGE,
  keywords: [
    "about bleeding ink johnstown",
    "tattoo shop johnstown pa",
    "isiah jackson tattoo artist",
  ],
});

const PRINCIPLES = [
  {
    title: "Walk-ins always welcome",
    body: "We do not gatekeep custom work. Walk in for a consultation, walk in for a small piece, or stop by to ask a question. The door is open Tuesday through Saturday.",
  },
  {
    title: "Free consultations",
    body: "Every custom piece starts with an honest conversation about what you want, where it goes, and what it will cost. In person, by phone, or via our booking form.",
  },
  {
    title: "Honest pricing",
    body: cleanPunctuation(POLICIES.pricingPosture),
  },
  {
    title: `Touch-ups within ${POLICIES.touchUpWindow}`,
    body: `Included free within ${POLICIES.touchUpWindow} of your session if healed ink needs a quick refresh (following aftercare guidelines).`,
  },
  {
    title: "Clean & safe always",
    body: "Single-use needles, strict barrier hygiene, and hospital-grade sterilization standards. Cleanliness is never an afterthought; it is our baseline.",
  },
  {
    title: "Coverups our specialty",
    body: "If you have an old tattoo you are ready to move past, we will design something fresh that conceals it cleanly and tell you upfront what is realistic.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        headline="The Shop"
        description="Small studio, hands-on artists, one standard: every piece leaves the chair with our name on it."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
      />

      {/* Story + real studio photo */}
      <section className="bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h2 className="m-0 mb-6 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
                Our story
              </h2>
              <div className="max-w-[65ch] space-y-5 text-base leading-relaxed text-ink-secondary">
                <p className="m-0">
                  {SHOP.legal} operates inside the {SHOP.address.mall} in {SHOP.address.city}, {SHOP.address.state}. Led by owner and lead artist {SHOP.owner}, we built a focused, welcoming studio where custom artwork, coverups, and bold color work come first.
                </p>
                <p className="m-0">
                  Whether you are walking in with a rough concept or booking a larger multi-hour session, every piece starts with a real, pressure-free conversation about placement, longevity, and budget. We take coverups seriously and tell you straight up what will heal cleanly.
                </p>
                <p className="m-0">
                  Appointments are preferred so we can prep your stencil right, and walk-ins are always welcome during shop hours for consultations and smaller pieces. If you want custom ink you will still love years from now, come talk to us.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-surface">
                <OptimizedPhoto
                  src={STUDIO_IMAGE}
                  alt="Isiah Jackson inside the Bleeding Ink studio at the Johnstown Galleria"
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The team */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
                The team
              </h2>
              <p className="mt-3 mb-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
                Two artists, one studio. Different perspectives, same commitment to the work.
              </p>
            </div>
            <Link
              href="/artists"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text no-underline transition-colors hover:text-ink-primary"
            >
              <span>See full artist pages</span>
              <ArrowRight size={15} weight="regular" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {ARTISTS.map((artist) => (
              <article
                key={artist.slug}
                className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-surface p-7"
              >
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                    {artist.role}
                  </div>
                  <h3 className="mt-1 mb-0 font-display text-2xl font-bold tracking-[-0.02em] text-ink-primary sm:text-3xl">
                    <Link
                      href={`/artists/${artist.slug}`}
                      className="text-ink-primary no-underline transition-colors hover:text-accent-text"
                    >
                      {artist.name}
                    </Link>
                  </h3>
                </div>

                <p className="m-0 max-w-[60ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {cleanPunctuation(artist.bio)}
                </p>

                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  {artist.specialties.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/15 bg-surface-raised px-3 py-1 font-mono text-xs text-ink-secondary"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Shop principles */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              What we stand for
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-2.5 rounded-2xl border border-white/10 bg-surface p-6"
              >
                <h3 className="m-0 font-display text-xl font-bold tracking-[-0.01em] text-ink-primary">
                  {item.title}
                </h3>
                <p className="m-0 text-sm leading-relaxed text-ink-secondary">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galleria visit card */}
      <section className="border-t border-white/10 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/15 bg-surface p-8 text-center sm:p-10">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
              <MapPin size={15} weight="regular" aria-hidden="true" />
              <span>Visit the Studio</span>
            </div>
            <h2 className="m-0 font-display text-3xl font-bold tracking-[-0.02em] text-ink-primary sm:text-4xl">
              Come see us
            </h2>
            <p className="mx-auto mt-3 mb-0 max-w-[54ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
              Inside the {SHOP.address.mall}, {SHOP.address.street}, {SHOP.address.city}, {SHOP.address.state} {SHOP.address.zip}. Open {HOURS_TEXT}. Walk-ins welcome, or book ahead for guaranteed chair time.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link href="/contact" className="btn-primary whitespace-nowrap">
                Get directions + hours
              </Link>
              <Link href="/book" className="btn-secondary whitespace-nowrap">
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
