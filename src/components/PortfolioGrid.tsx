"use client";

/**
 * PortfolioGrid — style + artist filterable portfolio grid with URL query sync
 * (?style=...&artist=...) and full-resolution PortfolioLightbox.
 *
 * Uses useSyncExternalStore over window.location.search so static SSR HTML renders
 * all portfolio cards immediately (optimal SEO & LCP, no Suspense fallback flash)
 * while still honoring shared URLs like /portfolio?style=Coverup on the client.
 */

import { useCallback, useState, useSyncExternalStore } from "react";
import { PORTFOLIO, PORTFOLIO_ARTISTS, PORTFOLIO_STYLES } from "@/data/portfolio";
import { getArtist } from "@/data/artists";
import { BLEED_RED, BLEED_RED_BRIGHT, BONE_WHITE } from "@/lib/constants";
import PortfolioCard from "./PortfolioCard";
import PortfolioLightbox from "./PortfolioLightbox";

const urlListeners = new Set<() => void>();

function subscribeSearch(listener: () => void): () => void {
  urlListeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    urlListeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

function getSearchSnapshot(): string {
  return window.location.search;
}

export default function PortfolioGrid() {
  const search = useSyncExternalStore(subscribeSearch, getSearchSnapshot, () => "");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const params = new URLSearchParams(search);
  const rawStyle = params.get("style");
  const rawArtist = params.get("artist");

  const styleFilter = rawStyle
    ? PORTFOLIO_STYLES.find((s) => s.toLowerCase() === rawStyle.toLowerCase()) ?? null
    : null;
  const artistFilter = rawArtist
    ? PORTFOLIO_ARTISTS.find((a) => a === rawArtist) ?? null
    : null;

  const updateUrl = useCallback((nextStyle: string | null, nextArtist: string | null) => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (nextStyle) url.searchParams.set("style", nextStyle);
    else url.searchParams.delete("style");
    if (nextArtist) url.searchParams.set("artist", nextArtist);
    else url.searchParams.delete("artist");
    window.history.replaceState({}, "", url.pathname + url.search);
    urlListeners.forEach((fn) => fn());
  }, []);

  const selectStyle = (next: string | null) => {
    setLightboxIndex(null);
    updateUrl(next, artistFilter);
  };

  const selectArtist = (next: string | null) => {
    setLightboxIndex(null);
    updateUrl(styleFilter, next);
  };

  const visible = PORTFOLIO.filter((p) => {
    if (styleFilter && p.style !== styleFilter) return false;
    if (artistFilter && p.artist !== artistFilter) return false;
    return true;
  });

  const showArtistFilter = PORTFOLIO_ARTISTS.length > 1;

  return (
    <>
      {/* Style filter chips */}
      <div
        role="group"
        aria-label="Filter portfolio by style"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          justifyContent: "center",
          marginBottom: showArtistFilter ? 16 : 40,
        }}
      >
        <button
          type="button"
          onClick={() => selectStyle(null)}
          aria-pressed={styleFilter === null}
          style={{
            padding: "8px 16px",
            background: styleFilter === null ? BLEED_RED : "transparent",
            color: BONE_WHITE,
            border: `2px solid ${styleFilter === null ? BLEED_RED : "rgba(245, 241, 232, 0.35)"}`,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            cursor: "pointer",
            borderRadius: 2,
            transition: "all 0.15s ease",
          }}
        >
          All ({PORTFOLIO.length})
        </button>
        {PORTFOLIO_STYLES.map((style) => {
          const count = PORTFOLIO.filter(
            (p) => p.style === style && (!artistFilter || p.artist === artistFilter)
          ).length;
          const active = styleFilter === style;
          return (
            <button
              key={style}
              type="button"
              onClick={() => selectStyle(style)}
              aria-pressed={active}
              style={{
                padding: "8px 16px",
                background: active ? BLEED_RED : "transparent",
                color: BONE_WHITE,
                border: `2px solid ${active ? BLEED_RED : "rgba(245, 241, 232, 0.35)"}`,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                cursor: "pointer",
                borderRadius: 2,
                transition: "all 0.15s ease",
              }}
            >
              {style} ({count})
            </button>
          );
        })}
      </div>

      {/* Artist filter chips (auto-surfaces once 2+ artists have portfolio pieces) */}
      {showArtistFilter && (
        <div
          role="group"
          aria-label="Filter portfolio by artist"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            justifyContent: "center",
            marginBottom: 40,
          }}
        >
          <button
            type="button"
            onClick={() => selectArtist(null)}
            aria-pressed={artistFilter === null}
            style={{
              padding: "6px 14px",
              background: "transparent",
              color: artistFilter === null ? BLEED_RED_BRIGHT : BONE_WHITE,
              border: `1px solid ${artistFilter === null ? BLEED_RED_BRIGHT : "rgba(245, 241, 232, 0.25)"}`,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              cursor: "pointer",
              borderRadius: 2,
            }}
          >
            All Artists
          </button>
          {PORTFOLIO_ARTISTS.map((slug) => {
            const active = artistFilter === slug;
            const label = getArtist(slug)?.name ?? slug;
            return (
              <button
                key={slug}
                type="button"
                onClick={() => selectArtist(slug)}
                aria-pressed={active}
                style={{
                  padding: "6px 14px",
                  background: "transparent",
                  color: active ? BLEED_RED_BRIGHT : BONE_WHITE,
                  border: `1px solid ${active ? BLEED_RED_BRIGHT : "rgba(245, 241, 232, 0.25)"}`,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  borderRadius: 2,
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}

      {/* Grid */}
      {visible.length === 0 ? (
        <p
          style={{
            textAlign: "center",
            color: BONE_WHITE,
            opacity: 0.75,
            fontSize: 16,
            padding: "60px 20px",
          }}
        >
          No pieces match this filter yet.
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
          }}
        >
          {visible.map((piece, idx) => (
            <PortfolioCard
              key={piece.id}
              piece={piece}
              onOpen={() => setLightboxIndex(idx)}
            />
          ))}
        </div>
      )}

      <PortfolioLightbox
        pieces={visible}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
