/**
 * PortfolioCard - Gallery-first Obsidian Atelier card for /portfolio, artist pages,
 * /coverups, and /flash. Zero overlay badges or buttons on top of the tattoo image.
 */

import { getArtist } from "@/data/artists";
import { formatPieceSize } from "@/lib/portfolio-filters";
import { cleanPunctuation } from "@/lib/utils";
import type { PortfolioPiece } from "@/types";
import OptimizedPhoto from "./OptimizedPhoto";

interface PortfolioCardProps {
  piece: PortfolioPiece;
  onOpen?: () => void;
}

export default function PortfolioCard({ piece, onOpen }: PortfolioCardProps) {
  const artistName = getArtist(piece.artist)?.name ?? "Bleeding Ink";
  const title = cleanPunctuation(piece.title);
  const style = cleanPunctuation(piece.style);
  const placement = cleanPunctuation(piece.placement);
  const size = formatPieceSize(piece.sizeInches);

  const imageContent = piece.imageUrl ? (
    <OptimizedPhoto
      src={piece.imageUrl}
      alt={`${title}, ${style} tattoo on ${placement.toLowerCase()} by ${artistName}`}
      width={900}
      height={900}
      loading="lazy"
      decoding="async"
      className="block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
    />
  ) : (
    <div className="flex h-full w-full items-center justify-center bg-surface-raised px-4 text-center font-mono text-xs text-ink-muted">
      {title}
    </div>
  );

  return (
    <article className="group flex flex-col">
      {onOpen ? (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Inspect ${title} full size`}
          className="relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/10 bg-surface text-left transition-colors duration-200 hover:border-white/30"
        >
          {imageContent}
        </button>
      ) : (
        <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-surface">
          {imageContent}
        </div>
      )}

      <div className="mt-3.5 space-y-1 px-0.5">
        <h3 className="m-0 font-display text-lg font-bold tracking-[-0.02em] leading-snug text-ink-primary sm:text-xl">
          {title}
        </h3>
        <p className="m-0 font-mono text-xs text-ink-muted">
          {style} / {placement} / {size}
        </p>
      </div>
    </article>
  );
}
