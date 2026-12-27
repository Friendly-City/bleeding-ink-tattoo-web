/**
 * Hero — pure Server Component full-bleed hero block for home + inner pages.
 *
 * Zero client JS: the ambient halo animation lives in globals.css (.hero-halo)
 * and automatically respects prefers-reduced-motion.
 */

import Link from "next/link";
import { BLEED_RED, BLEED_RED_BRIGHT, BONE_WHITE } from "@/lib/constants";
import HeroBackdrop from "./HeroBackdrop";

interface HeroProps {
  variant?: "home" | "compact";
  headline: string;
  tagline?: string;
  eyebrow?: string;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  backgroundImage?: string;
}

export default function Hero({
  variant = "home",
  headline,
  tagline,
  eyebrow,
  primaryCta,
  secondaryCta,
  backgroundImage,
}: HeroProps) {
  const isCompact = variant === "compact";

  return (
    <section
      style={{
        position: "relative",
        minHeight: isCompact ? "min(44dvh, 360px)" : "min(88dvh, 840px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        color: BONE_WHITE,
        background: backgroundImage
          ? `linear-gradient(rgba(10, 10, 10, 0.55), rgba(10, 10, 10, 0.88)), url(${backgroundImage})`
          : [
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139, 0, 0, 0.34) 0%, rgba(139, 0, 0, 0.08) 45%, transparent 70%)",
              "radial-gradient(ellipse 90% 100% at 50% 100%, rgba(95, 0, 0, 0.22) 0%, transparent 60%)",
              "radial-gradient(ellipse 100% 100% at 50% 50%, #0A0A0A 0%, #0A0A0A 70%)",
            ].join(", "),
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: isCompact ? "112px 24px 48px" : "120px 24px 64px",
        overflow: "hidden",
      }}
    >
      {/* Subtle paper-grain noise overlay */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(245,241,232,0.025) 0%, transparent 50%), " +
            "radial-gradient(circle at 80% 70%, rgba(245,241,232,0.02) 0%, transparent 50%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Custom SVG stencil backdrop art */}
      <div style={{ position: "absolute", inset: 0, zIndex: 2 }}>
        <HeroBackdrop opacity={0.55} />
      </div>

      {/* Pure-CSS ambient halo behind home headline (honors prefers-reduced-motion) */}
      {!isCompact && <div aria-hidden="true" className="hero-halo" />}

      {/* Top drip accent — home only */}
      {!isCompact && (
        <svg
          aria-hidden="true"
          viewBox="0 0 32 48"
          style={{
            position: "absolute",
            top: 12,
            left: "50%",
            transform: "translateX(-50%)",
            width: 56,
            height: 84,
            fill: BLEED_RED,
            opacity: 0.75,
            zIndex: 5,
            filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.6))",
          }}
        >
          <path d="M16 0 C16 0 32 18 32 30 C32 40 24 48 16 48 C8 48 0 40 0 30 C0 18 16 0 16 0 Z" />
        </svg>
      )}

      <div style={{ maxWidth: 980, width: "100%", position: "relative", zIndex: 4 }}>
        {eyebrow && (
          <div
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: BLEED_RED_BRIGHT,
              marginBottom: 16,
            }}
          >
            {eyebrow}
          </div>
        )}

        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: isCompact ? "clamp(40px, 7.5vw, 76px)" : "clamp(54px, 11vw, 132px)",
            textTransform: "uppercase",
            letterSpacing: "-0.03em",
            lineHeight: 0.94,
            margin: 0,
            color: BONE_WHITE,
            textShadow: isCompact
              ? "0 0 30px rgba(139, 0, 0, 0.25), 0 2px 0 rgba(0,0,0,0.4)"
              : "0 0 60px rgba(139, 0, 0, 0.45), 0 0 120px rgba(139, 0, 0, 0.25), 0 2px 0 rgba(0,0,0,0.5)",
          }}
        >
          {headline}
        </h1>

        {tagline && (
          <div style={{ position: "relative", display: "inline-block" }}>
            <p
              style={{
                fontFamily: "var(--font-marker)",
                fontSize: isCompact ? "clamp(17px, 2.4vw, 20px)" : "clamp(20px, 2.8vw, 25px)",
                marginTop: isCompact ? 18 : 26,
                marginBottom: primaryCta || secondaryCta ? 36 : isCompact ? 12 : 28,
                opacity: 0.92,
                letterSpacing: "0.01em",
                lineHeight: 1.45,
                maxWidth: 660,
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              {tagline}
            </p>
            {!isCompact && (
              <svg
                aria-hidden="true"
                viewBox="0 0 64 12"
                style={{
                  position: "absolute",
                  left: "50%",
                  bottom: primaryCta || secondaryCta ? 16 : -4,
                  transform: "translateX(-50%)",
                  width: 64,
                  height: 12,
                  fill: BLEED_RED_BRIGHT,
                  opacity: 0.75,
                }}
              >
                <path d="M4 0 C4 0 8 4 8 7 C8 10 6 12 4 12 C2 12 0 10 0 7 C0 4 4 0 4 0 Z M14 0 L18 0 L18 4 L14 4 Z M22 0 C22 0 24 2 24 5 L24 9 L20 9 L20 5 C20 2 22 0 22 0 Z" />
              </svg>
            )}
          </div>
        )}

        {(primaryCta || secondaryCta) && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 16,
              justifyContent: "center",
              marginTop: 8,
            }}
          >
            {primaryCta && (
              <Link
                href={primaryCta.href}
                className="btn-primary"
                style={{ fontSize: 15, padding: "16px 32px", whiteSpace: "nowrap" }}
              >
                {primaryCta.label}
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="btn-secondary"
                style={{
                  fontSize: 15,
                  padding: "16px 32px",
                  color: BONE_WHITE,
                  borderColor: BONE_WHITE,
                  whiteSpace: "nowrap",
                }}
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
