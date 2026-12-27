"use client";

/**
 * PortfolioLightbox — accessible full-resolution photo viewer for /portfolio.
 *
 * - Focus moves inside on open, traps Tab, restores focus on close
 * - Keyboard navigation: Escape, ArrowLeft, ArrowRight
 * - Mobile horizontal swipe support
 * - Direct pre-filled CTA into /book?artist=...&style=...&ref=...
 */

import Link from "next/link";
import { useEffect, useRef } from "react";
import { BLEED_RED, BLEED_RED_BRIGHT, BONE_WHITE, INK_BLACK } from "@/lib/constants";
import { getArtist } from "@/data/artists";
import type { PortfolioPiece } from "@/types";

interface PortfolioLightboxProps {
  pieces: PortfolioPiece[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

function formatSize(sizeInches: string): string {
  return /\d/.test(sizeInches) && !sizeInches.includes("″") && !sizeInches.includes('"')
    ? `${sizeInches}″`
    : sizeInches;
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

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < pieces.length;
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
  const bookHref = `/book?artist=${encodeURIComponent(piece.artist)}&style=${encodeURIComponent(piece.style)}&ref=${encodeURIComponent(piece.title)}`;

  const goPrev = () => onChangeIndex((activeIndex - 1 + pieces.length) % pieces.length);
  const goNext = () => onChangeIndex((activeIndex + 1) % pieces.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${piece.title} — ${piece.style} tattoo`}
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
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "rgba(10, 10, 10, 0.94)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px 16px",
        overflowY: "auto",
      }}
    >
      <div
        className="lightbox-shell"
        style={{
          width: "100%",
          maxWidth: 980,
          background: INK_BLACK,
          border: "1px solid rgba(245, 241, 232, 0.2)",
          color: BONE_WHITE,
          position: "relative",
          display: "grid",
          gridTemplateColumns: "1fr",
          overflow: "hidden",
        }}
      >
        {/* Top bar controls */}
        <div
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            zIndex: 10,
            display: "flex",
            gap: 8,
            alignItems: "center",
          }}
        >
          <span
            style={{
              background: "rgba(10, 10, 10, 0.85)",
              border: "1px solid rgba(245, 241, 232, 0.25)",
              color: BONE_WHITE,
              padding: "6px 10px",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.06em",
            }}
          >
            {activeIndex + 1} / {pieces.length}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            style={{
              width: 40,
              height: 40,
              background: "rgba(10, 10, 10, 0.88)",
              border: `2px solid ${BONE_WHITE}`,
              color: BONE_WHITE,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            ✕
          </button>
        </div>

        {/* Full image panel */}
        <div
          style={{
            position: "relative",
            background: "#050505",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 320,
          }}
        >
          {piece.imageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={piece.imageUrl}
              alt={`${piece.title} — ${piece.style} tattoo on ${piece.placement.toLowerCase()} by ${artistName}`}
              width={900}
              height={900}
              style={{
                display: "block",
                width: "100%",
                maxHeight: "76dvh",
                objectFit: "contain",
              }}
            />
          )}

          {pieces.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous tattoo"
                style={{
                  position: "absolute",
                  left: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: 42,
                  height: 42,
                  background: "rgba(10, 10, 10, 0.85)",
                  border: "1px solid rgba(245, 241, 232, 0.4)",
                  color: BONE_WHITE,
                  cursor: "pointer",
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                ‹
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next tattoo"
                style={{
                  position: "absolute",
                  right: 10,
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: 42,
                  height: 42,
                  background: "rgba(10, 10, 10, 0.85)",
                  border: "1px solid rgba(245, 241, 232, 0.4)",
                  color: BONE_WHITE,
                  cursor: "pointer",
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                ›
              </button>
            </>
          )}
        </div>

        {/* Details & booking CTA panel */}
        <div
          style={{
            padding: "28px 28px 32px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            justifyContent: "center",
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            <span
              style={{
                padding: "4px 10px",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: BONE_WHITE,
                background: BLEED_RED,
              }}
            >
              {piece.style}
            </span>
            <span
              style={{
                padding: "4px 10px",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: BONE_WHITE,
                border: "1px solid rgba(245, 241, 232, 0.25)",
              }}
            >
              {piece.placement}
            </span>
            <span
              style={{
                padding: "4px 10px",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: BONE_WHITE,
                border: "1px solid rgba(245, 241, 232, 0.25)",
              }}
            >
              {formatSize(piece.sizeInches)}
            </span>
          </div>

          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(26px, 4vw, 34px)",
              textTransform: "uppercase",
              margin: 0,
              letterSpacing: "-0.01em",
              lineHeight: 1.02,
            }}
          >
            {piece.title}
          </h3>

          <div style={{ fontSize: 13, opacity: 0.85 }}>
            Artist:{" "}
            <Link
              href={`/artists/${piece.artist}`}
              onClick={onClose}
              style={{ color: BLEED_RED_BRIGHT, fontWeight: 700, textDecoration: "none" }}
            >
              {artistName} →
            </Link>
          </div>

          <p style={{ fontSize: 15, lineHeight: 1.65, margin: 0, opacity: 0.88 }}>
            {piece.description}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
            <Link
              href={bookHref}
              onClick={onClose}
              className="btn-primary"
              style={{ fontSize: 14, padding: "14px 20px" }}
            >
              Book a Piece Like This →
            </Link>
            {piece.instagramUrl && (
              <a
                href={piece.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-dark"
                style={{ fontSize: 13, padding: "11px 18px" }}
              >
                View Original Reel on Instagram ↗
              </a>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 820px) {
          .lightbox-shell {
            grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr) !important;
          }
        }
      `}</style>
    </div>
  );
}
