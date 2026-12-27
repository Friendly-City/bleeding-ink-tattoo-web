/**
 * PortfolioCard — one tile in the /portfolio, artist, and home recent-work grids.
 * When `onOpen` is provided, clicking the photo opens the full-resolution lightbox.
 */

import { BLEED_RED, BONE_WHITE, INK_BLACK } from "@/lib/constants";
import { getArtist } from "@/data/artists";
import type { PortfolioPiece } from "@/types";
import TattooSVG from "./TattooSVG";
import OptimizedPhoto from "./OptimizedPhoto";

interface PortfolioCardProps {
  piece: PortfolioPiece;
  onOpen?: () => void;
}

function formatSize(sizeInches: string): string {
  return /\d/.test(sizeInches) && !sizeInches.includes("″") && !sizeInches.includes('"')
    ? `${sizeInches}″`
    : sizeInches;
}

export default function PortfolioCard({ piece, onOpen }: PortfolioCardProps) {
  const artistName = getArtist(piece.artist)?.name ?? "Bleeding Ink";

  const imageNode = piece.imageUrl ? (
    <OptimizedPhoto
      src={piece.imageUrl}
      alt={`${piece.title} — ${piece.style} tattoo on ${piece.placement.toLowerCase()} by ${artistName}`}
      width={900}
      height={900}
      loading="lazy"
      decoding="async"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block",
      }}
    />
  ) : (
    <TattooSVG style={piece.svgStyle} accent={piece.accent} />
  );

  return (
    <article
      className="card"
      style={{
        display: "flex",
        flexDirection: "column",
        background: BONE_WHITE,
        color: INK_BLACK,
        overflow: "hidden",
      }}
    >
      {/* Image area — clickable button when lightbox handler is attached */}
      {onOpen ? (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Inspect ${piece.title} full size`}
          style={{
            position: "relative",
            aspectRatio: "1 / 1",
            width: "100%",
            background: piece.imageUrl
              ? INK_BLACK
              : `linear-gradient(135deg, ${piece.accent}22 0%, ${INK_BLACK} 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: piece.imageUrl ? 0 : 24,
            border: "none",
            cursor: "zoom-in",
            overflow: "hidden",
          }}
        >
          {imageNode}
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: 10,
              right: 10,
              background: "rgba(10, 10, 10, 0.82)",
              color: BONE_WHITE,
              padding: "4px 9px",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              border: "1px solid rgba(245, 241, 232, 0.25)",
            }}
          >
            Zoom +
          </span>
        </button>
      ) : (
        <div
          style={{
            aspectRatio: "1 / 1",
            width: "100%",
            background: piece.imageUrl
              ? INK_BLACK
              : `linear-gradient(135deg, ${piece.accent}22 0%, ${INK_BLACK} 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: piece.imageUrl ? 0 : 24,
            overflow: "hidden",
          }}
        >
          {imageNode}
        </div>
      )}

      {/* Body */}
      <div style={{ padding: "20px 24px 24px", display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          <span
            style={{
              display: "inline-block",
              padding: "4px 10px",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              color: BONE_WHITE,
              background: BLEED_RED,
              borderRadius: 2,
            }}
          >
            {piece.style}
          </span>
          <span
            style={{
              display: "inline-block",
              padding: "4px 10px",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              color: INK_BLACK,
              background: "rgba(10, 10, 10, 0.08)",
              borderRadius: 2,
            }}
          >
            {piece.placement}
          </span>
          <span
            style={{
              display: "inline-block",
              padding: "4px 10px",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              color: INK_BLACK,
              background: "rgba(10, 10, 10, 0.08)",
              borderRadius: 2,
            }}
          >
            {formatSize(piece.sizeInches)}
          </span>
        </div>

        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 24,
            margin: 0,
            letterSpacing: "-0.01em",
            textTransform: "uppercase",
          }}
        >
          {piece.title}
        </h3>

        <p style={{ fontSize: 14, lineHeight: 1.55, margin: 0, opacity: 0.8 }}>
          {piece.description}
        </p>
      </div>
    </article>
  );
}
