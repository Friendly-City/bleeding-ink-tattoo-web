/**
 * ArtistCard - Obsidian Atelier artist preview tile for /artists grid.
 */

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import OptimizedPhoto from "@/components/OptimizedPhoto";
import { cleanPunctuation } from "@/lib/utils";
import type { Artist } from "@/types";

interface ArtistCardProps {
  artist: Artist;
}

export default function ArtistCard({ artist }: ArtistCardProps) {
  const initials = artist.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <Link
      href={`/artists/${artist.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface text-ink-primary no-underline transition-colors duration-200 hover:border-white/30"
    >
      {artist.photo ? (
        <div className="aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-surface-raised">
          <OptimizedPhoto
            src={artist.photo}
            alt={`${artist.name} inside the Bleeding Ink studio`}
            width={960}
            height={720}
            loading="lazy"
            decoding="async"
            className="block h-full w-full object-cover object-[center_20%] transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
      ) : (
        <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 border-b border-white/10 bg-surface-raised px-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-accent/40 bg-accent/15 font-display text-2xl font-bold text-ink-primary">
            {initials}
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
            Portrait coming soon
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
          {artist.role}
        </div>
        <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] leading-tight text-ink-primary sm:text-3xl">
          {artist.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
          {cleanPunctuation(artist.bio)}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {artist.specialties.map((specialty) => (
            <span
              key={specialty}
              className="rounded-full border border-white/20 bg-surface-raised px-3 py-1 text-xs font-medium text-ink-primary"
            >
              {specialty}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent-text transition-colors group-hover:text-ink-primary">
          <span>View profile</span>
          <ArrowRight size={16} weight="regular" aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}
