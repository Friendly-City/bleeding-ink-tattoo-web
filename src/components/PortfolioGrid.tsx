"use client";

/**
 * PortfolioGrid - Style + Body Placement (+ auto-surfacing Artist) filterable
 * gallery with URL query sync (?style=...&placement=...&artist=...) and
 * full-resolution frosted PortfolioLightbox.
 *
 * Uses useSyncExternalStore over window.location.search so static SSR HTML renders
 * all 15 portfolio items immediately (optimal SEO & LCP, zero Suspense bailout).
 */

import { useCallback, useState, useSyncExternalStore } from "react";
import { X } from "@phosphor-icons/react";
import { PORTFOLIO, PORTFOLIO_ARTISTS, PORTFOLIO_STYLES } from "@/data/portfolio";
import { getArtist } from "@/data/artists";
import {
  filterPortfolio,
  getPlacementGroups,
  type PlacementGroup,
} from "@/lib/portfolio-filters";
import PortfolioCard from "./PortfolioCard";
import PortfolioLightbox from "./PortfolioLightbox";

const PLACEMENT_GROUPS = getPlacementGroups(PORTFOLIO);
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
  const rawPlacement = params.get("placement");
  const rawArtist = params.get("artist");

  const styleFilter = rawStyle
    ? PORTFOLIO_STYLES.find((s) => s.toLowerCase() === rawStyle.toLowerCase()) ?? null
    : null;
  const placementFilter: PlacementGroup | null = rawPlacement
    ? PLACEMENT_GROUPS.find((p) => p.toLowerCase() === rawPlacement.toLowerCase()) ?? null
    : null;
  const artistFilter = rawArtist
    ? PORTFOLIO_ARTISTS.find((a) => a === rawArtist) ?? null
    : null;

  const updateUrl = useCallback(
    (
      nextStyle: string | null,
      nextPlacement: PlacementGroup | null,
      nextArtist: string | null
    ) => {
      if (typeof window === "undefined") return;
      const url = new URL(window.location.href);
      if (nextStyle) url.searchParams.set("style", nextStyle);
      else url.searchParams.delete("style");
      if (nextPlacement) url.searchParams.set("placement", nextPlacement);
      else url.searchParams.delete("placement");
      if (nextArtist) url.searchParams.set("artist", nextArtist);
      else url.searchParams.delete("artist");
      window.history.replaceState({}, "", url.pathname + url.search);
      urlListeners.forEach((fn) => fn());
    },
    []
  );

  const selectStyle = (next: string | null) => {
    setLightboxIndex(null);
    updateUrl(next, placementFilter, artistFilter);
  };

  const selectPlacement = (next: PlacementGroup | null) => {
    setLightboxIndex(null);
    updateUrl(styleFilter, next, artistFilter);
  };

  const selectArtist = (next: string | null) => {
    setLightboxIndex(null);
    updateUrl(styleFilter, placementFilter, next);
  };

  const clearAllFilters = () => {
    setLightboxIndex(null);
    updateUrl(null, null, null);
  };

  const visible = filterPortfolio(PORTFOLIO, {
    style: styleFilter,
    placement: placementFilter,
    artist: artistFilter,
  });

  const allStylesCount = filterPortfolio(PORTFOLIO, {
    placement: placementFilter,
    artist: artistFilter,
  }).length;

  const showArtistFilter = PORTFOLIO_ARTISTS.length > 1;
  const hasActiveFilters = Boolean(styleFilter || placementFilter || artistFilter);

  return (
    <>
      <div className="mb-10 space-y-4">
        {/* Primary filter row: Style */}
        <div
          role="group"
          aria-label="Filter portfolio by style"
          className="flex flex-wrap items-center gap-2"
        >
          <span className="mr-1 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
            Style
          </span>
          <button
            type="button"
            onClick={() => selectStyle(null)}
            aria-pressed={styleFilter === null}
            className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-150 sm:text-sm ${
              styleFilter === null
                ? "border-accent bg-accent text-white"
                : "border-white/40 bg-surface text-ink-secondary hover:border-white/60 hover:text-ink-primary"
            }`}
          >
            All ({allStylesCount})
          </button>
          {PORTFOLIO_STYLES.map((style) => {
            const count = filterPortfolio(PORTFOLIO, {
              style,
              placement: placementFilter,
              artist: artistFilter,
            }).length;
            const active = styleFilter === style;
            return (
              <button
                key={style}
                type="button"
                onClick={() => selectStyle(style)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-150 sm:text-sm ${
                  active
                    ? "border-accent bg-accent text-white"
                    : "border-white/40 bg-surface text-ink-secondary hover:border-white/60 hover:text-ink-primary"
                }`}
              >
                {style} ({count})
              </button>
            );
          })}
        </div>

        {/* Secondary filter row: Body Placement */}
        <div
          role="group"
          aria-label="Filter portfolio by body placement"
          className="flex flex-wrap items-center gap-2"
        >
          <span className="mr-1 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
            Placement
          </span>
          <button
            type="button"
            onClick={() => selectPlacement(null)}
            aria-pressed={placementFilter === null}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-150 ${
              placementFilter === null
                ? "border-accent-text bg-accent/15 text-ink-primary"
                : "border-white/40 bg-transparent text-ink-secondary hover:border-white/60 hover:text-ink-primary"
            }`}
          >
            All Placements
          </button>
          {PLACEMENT_GROUPS.map((group) => {
            const active = placementFilter === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => selectPlacement(group)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-150 ${
                  active
                    ? "border-accent-text bg-accent/15 text-ink-primary"
                    : "border-white/40 bg-transparent text-ink-secondary hover:border-white/60 hover:text-ink-primary"
                }`}
              >
                {group}
              </button>
            );
          })}
        </div>

        {/* Auto-surfacing Artist filter (visible when 2+ artists have pieces) */}
        {showArtistFilter && (
          <div
            role="group"
            aria-label="Filter portfolio by artist"
            className="flex flex-wrap items-center gap-2"
          >
            <span className="mr-1 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              Artist
            </span>
            <button
              type="button"
              onClick={() => selectArtist(null)}
              aria-pressed={artistFilter === null}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-150 ${
                artistFilter === null
                  ? "border-accent-text bg-accent/15 text-ink-primary"
                  : "border-white/40 bg-transparent text-ink-secondary hover:border-white/60 hover:text-ink-primary"
              }`}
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
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-150 ${
                    active
                      ? "border-accent-text bg-accent/15 text-ink-primary"
                      : "border-white/40 bg-transparent text-ink-secondary hover:border-white/60 hover:text-ink-primary"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}

        {/* Active count + quick reset */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
          <p className="m-0 font-mono text-xs text-ink-muted" aria-live="polite">
            Showing {visible.length} of {PORTFOLIO.length} pieces
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/40 px-3 py-1 font-mono text-xs text-ink-secondary transition-colors hover:border-white/60 hover:text-ink-primary"
            >
              <X size={12} weight="regular" aria-hidden="true" />
              <span>Clear filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Editorial 3-column grid or empty state */}
      {visible.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-surface px-6 py-16 text-center">
          <p className="mx-auto max-w-md text-base text-ink-secondary">
            No pieces match that style and body placement combination yet.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="btn-secondary mt-6 border-white/40 hover:border-white/60"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
