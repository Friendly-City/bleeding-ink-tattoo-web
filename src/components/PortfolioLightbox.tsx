"use client";

/**
 * PortfolioLightbox - Accessible frosted obsidian full-resolution viewer.
 *
 * - Focus moves inside on open, traps Tab, restores focus on close
 * - Keyboard navigation: Escape, ArrowLeft, ArrowRight
 * - Mobile horizontal swipe support
 * - Direct pre-filled CTA into /book?artist=...&style=...&ref=...
 */

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CaretLeft,
  CaretRight,
  X,
} from "@phosphor-icons/react";
import { getArtist } from "@/data/artists";
import { formatPieceSize } from "@/lib/portfolio-filters";
import { cleanPunctuation } from "@/lib/utils";
import type { PortfolioPiece } from "@/types";
import OptimizedPhoto from "./OptimizedPhoto";

interface PortfolioLightboxProps {
  pieces: PortfolioPiece[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export default function PortfolioLightbox({
  pieces,
  activeIndex,
  onClose,
  onChangeIndex,
}: PortfolioLightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const isOpen =
    activeIndex !== null && activeIndex >= 0 && activeIndex < pieces.length;
  const piece = isOpen ? pieces[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      prevFocusRef.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowRight" && pieces.length > 1) {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % pieces.length);
        return;
      }
      if (e.key === "ArrowLeft" && pieces.length > 1) {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + pieces.length) % pieces.length);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, activeIndex, pieces.length, onClose, onChangeIndex]);

  if (!isOpen || !piece || activeIndex === null) return null;

  const artistName = getArtist(piece.artist)?.name ?? "Bleeding Ink";
  const title = cleanPunctuation(piece.title);
  const style = cleanPunctuation(piece.style);
  const placement = cleanPunctuation(piece.placement);
  const description = cleanPunctuation(piece.description);
  const size = formatPieceSize(piece.sizeInches);

  const bookHref = `/book?artist=${encodeURIComponent(piece.artist)}&style=${encodeURIComponent(piece.style)}&ref=${encodeURIComponent(piece.title)}`;

  const goPrev = () =>
    onChangeIndex((activeIndex - 1 + pieces.length) % pieces.length);
  const goNext = () => onChangeIndex((activeIndex + 1) % pieces.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title}, ${style} tattoo`}
      ref={dialogRef}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null || pieces.length <= 1) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        touchStartX.current = null;
        if (delta > 50) goPrev();
        else if (delta < -50) goNext();
      }}
      className="fixed inset-0 z-[200] flex items-start justify-center overflow-y-auto bg-canvas/90 p-4 backdrop-blur-2xl sm:p-6"
    >
      <div className="relative my-auto grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-2xl border border-white/15 bg-surface text-ink-primary shadow-2xl lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        {/* Top-right counter + close controls */}
        <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
          <span className="rounded-full border border-white/30 bg-canvas/85 px-3 py-1.5 font-mono text-xs text-ink-primary backdrop-blur-md">
            {activeIndex + 1} / {pieces.length}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-canvas/85 text-ink-primary backdrop-blur-md transition-colors hover:border-white/60 hover:bg-surface-raised"
          >
            <X size={18} weight="regular" aria-hidden="true" />
          </button>
        </div>

        {/* Full-resolution artwork stage */}
        <div className="relative flex min-h-[280px] items-center justify-center bg-canvas sm:min-h-[380px]">
          {piece.imageUrl && (
            <OptimizedPhoto
              src={piece.imageUrl}
              alt={`${title}, ${style} tattoo on ${placement.toLowerCase()} by ${artistName}`}
              width={900}
              height={900}
              className="block max-h-[75dvh] w-full object-contain"
            />
          )}

          {pieces.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous tattoo"
                className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-canvas/85 text-ink-primary backdrop-blur-md transition-colors hover:border-white/60 hover:bg-surface-raised"
              >
                <CaretLeft size={20} weight="regular" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next tattoo"
                className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-canvas/85 text-ink-primary backdrop-blur-md transition-colors hover:border-white/60 hover:bg-surface-raised"
              >
                <CaretRight size={20} weight="regular" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Metadata & booking CTA panel */}
        <div className="flex flex-col justify-center gap-5 p-6 sm:p-8 lg:pt-14">
          <div className="flex flex-wrap items-center gap-2 pr-20 lg:pr-0">
            <span className="rounded-full bg-accent px-3 py-1 font-mono text-xs font-medium text-white">
              {style}
            </span>
            <span className="rounded-full border border-white/20 bg-surface-raised px-3 py-1 font-mono text-xs text-ink-secondary">
              {placement}
            </span>
            <span className="rounded-full border border-white/20 bg-surface-raised px-3 py-1 font-mono text-xs text-ink-secondary">
              {size}
            </span>
          </div>

          <h3 className="m-0 font-display text-2xl font-bold tracking-[-0.02em] leading-[1.1] text-ink-primary sm:text-3xl">
            {title}
          </h3>

          <div className="text-sm text-ink-secondary">
            Artist:{" "}
            <Link
              href={`/artists/${piece.artist}`}
              onClick={onClose}
              className="inline-flex items-center gap-1 font-semibold text-accent-text no-underline hover:underline"
            >
              <span>{artistName}</span>
              <ArrowRight size={14} weight="regular" aria-hidden="true" />
            </Link>
          </div>

          <p className="m-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {description}
          </p>

          <div className="mt-2 flex flex-col gap-3">
            <Link
              href={bookHref}
              onClick={onClose}
              className="btn-primary w-full justify-center"
            >
              <span>Book Similar Piece</span>
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
            {piece.instagramUrl && (
              <a
                href={piece.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full justify-center border-white/40 hover:border-white/60"
              >
                <span>View Original Reel on Instagram</span>
                <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
