/**
 * ArtistCard — artist preview tile for /artists grid.
 */

import Link from "next/link";
import OptimizedPhoto from "@/components/OptimizedPhoto";
import { BLEED_RED, BONE_WHITE, INK_BLACK } from "@/lib/constants";
import type { Artist } from "@/types";

interface ArtistCardProps {
  artist: Artist;
}

export default function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <Link
      href={`/artists/${artist.slug}`}
      className="card"
      style={{
        display: "flex",
        flexDirection: "column",
        background: BONE_WHITE,
        color: INK_BLACK,
        textDecoration: "none",
        overflow: "hidden",
      }}
    >
      {artist.photo ? (
        <OptimizedPhoto
          src={artist.photo}
          alt={`${artist.name} inside the Bleeding Ink studio`}
          width={960}
          height={720}
          loading="lazy"
          decoding="async"
          style={{
            display: "block",
            width: "100%",
            height: 240,
            objectFit: "cover",
            objectPosition: "center 20%",
          }}
        />
      ) : (
        <div
          style={{
            height: 240,
            background: INK_BLACK,
            color: BONE_WHITE,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            borderBottom: `3px solid ${BLEED_RED}`,
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              background: BLEED_RED,
              color: BONE_WHITE,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-display)",
              fontSize: 28,
            }}
          >
            {artist.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)}
          </div>
          <span style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.12em", opacity: 0.7 }}>
            Portrait coming soon
          </span>
        </div>
      )}

      <div style={{ padding: 32, display: "flex", flexDirection: "column", flex: 1 }}>
        <div
          style={{
            fontFamily: "var(--font-marker)",
            color: BLEED_RED,
            fontSize: 14,
            marginBottom: 8,
            letterSpacing: "0.02em",
          }}
        >
          {artist.role}
        </div>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 32,
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
            margin: 0,
            marginBottom: 16,
            lineHeight: 1,
          }}
        >
          {artist.name}
        </h3>
        <p style={{ fontSize: 15, lineHeight: 1.55, margin: 0, marginBottom: 20, opacity: 0.85 }}>
          {artist.bio}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
          {artist.specialties.map((s) => (
            <span
              key={s}
              style={{
                fontSize: 11,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                padding: "4px 10px",
                border: `1px solid ${BLEED_RED}`,
                color: BLEED_RED,
              }}
            >
              {s}
            </span>
          ))}
        </div>
        <div
          style={{
            marginTop: "auto",
            fontSize: 13,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            color: BLEED_RED,
          }}
        >
          View profile →
        </div>
      </div>
    </Link>
  );
}
