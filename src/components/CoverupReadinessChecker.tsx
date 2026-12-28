"use client";

/**
 * CoverupReadinessChecker — interactive 4-question self-check on /coverups.
 *
 * Uses pure inline styles, semantic <fieldset>/<legend> groups, WCAG AA/AAA
 * contrast tokens from @/lib/constants, and hands straight off to /book with
 * ?service=coverups so the consultation form auto-enables coverup photo upload.
 */

import { useState } from "react";
import Link from "next/link";
import {
  ASH_GRAY,
  BLEED_RED,
  BLEED_RED_BRIGHT,
  BONE_WHITE,
  DEPOSIT_MIN,
  DEPOSIT_POLICY,
  GOLD,
  INK_BLACK,
  SHOP,
} from "@/lib/constants";
import {
  evaluateCoverupReadiness,
  type CoverupAnswers,
  type CoverupStyleGoal,
  type CoverupVerdict,
  type InkDensity,
} from "@/lib/coverup";
import { formatUSD, telLink } from "@/lib/utils";

const INITIAL_ANSWERS: CoverupAnswers = {
  inkDensity: "medium",
  openToLarger: true,
  styleGoal: "black-grey",
  hadLaser: false,
};

const DENSITY_OPTIONS: { value: InkDensity; label: string; hint: string }[] = [
  { value: "light", label: "Light / Faded", hint: "Old grey, washed out, or fine line" },
  { value: "medium", label: "Medium", hint: "Visible color, shading, or normal lines" },
  { value: "heavy-black", label: "Heavy Black", hint: "Solid dark tribal, lettering, or blackout" },
];

const STYLE_OPTIONS: { value: CoverupStyleGoal; label: string; hint: string }[] = [
  { value: "black-grey", label: "Black & Grey", hint: "Realism, shadows, horror, smoke" },
  { value: "color", label: "Color", hint: "Deep crimson, teal, saturated tones" },
  { value: "unsure", label: "Open / Unsure", hint: "Let's plan what covers cleanest" },
];

const VERDICT_META: Record<
  CoverupVerdict,
  { badge: string; badgeBg: string; badgeColor: string; borderColor: string }
> = {
  "strong-candidate": {
    badge: "Strong Candidate",
    badgeBg: BLEED_RED,
    badgeColor: BONE_WHITE,
    borderColor: BLEED_RED_BRIGHT,
  },
  "consult-recommended": {
    badge: "Consult Recommended",
    badgeBg: GOLD,
    badgeColor: INK_BLACK,
    borderColor: GOLD,
  },
  "laser-may-help": {
    badge: "Laser May Help First",
    badgeBg: GOLD,
    badgeColor: INK_BLACK,
    borderColor: GOLD,
  },
};

function choiceButtonStyle(selected: boolean): React.CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 4,
    textAlign: "left",
    padding: "12px 14px",
    minHeight: 44,
    background: selected ? BLEED_RED : "#FFFFFF",
    color: selected ? BONE_WHITE : INK_BLACK,
    border: `2px solid ${selected ? BLEED_RED : "rgba(10, 10, 10, 0.22)"}`,
    cursor: "pointer",
    fontFamily: "var(--font-body)",
    transition: "background 0.15s ease, color 0.15s ease, border-color 0.15s ease",
  };
}

export default function CoverupReadinessChecker() {
  const [answers, setAnswers] = useState<CoverupAnswers>(INITIAL_ANSWERS);
  const assessment = evaluateCoverupReadiness(answers);
  const meta = VERDICT_META[assessment.verdict];

  return (
    <div className="coverup-checker-grid">
      {/* Left: 4-question form */}
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {/* Q1: Ink density */}
        <fieldset style={{ border: "none", margin: 0, padding: 0 }}>
          <legend
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 20,
              textTransform: "uppercase",
              letterSpacing: "0.01em",
              marginBottom: 10,
              color: INK_BLACK,
              padding: 0,
            }}
          >
            1. How dark is the old tattoo?
          </legend>
          <div className="coverup-options-3">
            {DENSITY_OPTIONS.map((opt) => {
              const selected = answers.inkDensity === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setAnswers((prev) => ({ ...prev, inkDensity: opt.value }))}
                  style={choiceButtonStyle(selected)}
                >
                  <span style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.2 }}>{opt.label}</span>
                  <span
                    style={{
                      fontSize: 12,
                      lineHeight: 1.35,
                      color: selected ? "rgba(245, 241, 232, 0.9)" : ASH_GRAY,
                    }}
                  >
                    {opt.hint}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Q2: Open to larger */}
        <fieldset style={{ border: "none", margin: 0, padding: 0 }}>
          <legend
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 20,
              textTransform: "uppercase",
              letterSpacing: "0.01em",
              marginBottom: 10,
              color: INK_BLACK,
              padding: 0,
            }}
          >
            2. Open to going 2–3× larger?
          </legend>
          <div className="form-row-2">
            {[
              { value: true, label: "Yes — open to larger", hint: "Gives fresh art room to breathe" },
              { value: false, label: "No — keep similar size", hint: "Tighter design constraints" },
            ].map((opt) => {
              const selected = answers.openToLarger === opt.value;
              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setAnswers((prev) => ({ ...prev, openToLarger: opt.value }))}
                  style={choiceButtonStyle(selected)}
                >
                  <span style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.2 }}>{opt.label}</span>
                  <span
                    style={{
                      fontSize: 12,
                      lineHeight: 1.35,
                      color: selected ? "rgba(245, 241, 232, 0.9)" : ASH_GRAY,
                    }}
                  >
                    {opt.hint}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Q3: Style goal */}
        <fieldset style={{ border: "none", margin: 0, padding: 0 }}>
          <legend
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 20,
              textTransform: "uppercase",
              letterSpacing: "0.01em",
              marginBottom: 10,
              color: INK_BLACK,
              padding: 0,
            }}
          >
            3. What style are you aiming for?
          </legend>
          <div className="coverup-options-3">
            {STYLE_OPTIONS.map((opt) => {
              const selected = answers.styleGoal === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setAnswers((prev) => ({ ...prev, styleGoal: opt.value }))}
                  style={choiceButtonStyle(selected)}
                >
                  <span style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.2 }}>{opt.label}</span>
                  <span
                    style={{
                      fontSize: 12,
                      lineHeight: 1.35,
                      color: selected ? "rgba(245, 241, 232, 0.9)" : ASH_GRAY,
                    }}
                  >
                    {opt.hint}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Q4: Had laser */}
        <fieldset style={{ border: "none", margin: 0, padding: 0 }}>
          <legend
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 20,
              textTransform: "uppercase",
              letterSpacing: "0.01em",
              marginBottom: 10,
              color: INK_BLACK,
              padding: 0,
            }}
          >
            4. Any laser lightening yet?
          </legend>
          <div className="form-row-2">
            {[
              { value: false, label: "No laser sessions", hint: "Original untouched ink" },
              { value: true, label: "Yes — had laser", hint: "Already faded or in progress" },
            ].map((opt) => {
              const selected = answers.hadLaser === opt.value;
              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setAnswers((prev) => ({ ...prev, hadLaser: opt.value }))}
                  style={choiceButtonStyle(selected)}
                >
                  <span style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.2 }}>{opt.label}</span>
                  <span
                    style={{
                      fontSize: 12,
                      lineHeight: 1.35,
                      color: selected ? "rgba(245, 241, 232, 0.9)" : ASH_GRAY,
                    }}
                  >
                    {opt.hint}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      {/* Right: live assessment readout */}
      <div
        style={{
          background: INK_BLACK,
          color: BONE_WHITE,
          padding: 28,
          border: `2px solid ${meta.borderColor}`,
          display: "flex",
          flexDirection: "column",
          gap: 18,
          alignSelf: "stretch",
        }}
      >
        {/* Concise aria-live region — verdict badge & headline only */}
        <div aria-live="polite" aria-atomic="true">
          <span
            style={{
              display: "inline-block",
              padding: "5px 12px",
              fontSize: 11,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              background: meta.badgeBg,
              color: meta.badgeColor,
              marginBottom: 14,
            }}
          >
            {meta.badge}
          </span>
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(26px, 4vw, 34px)",
              lineHeight: 1,
              textTransform: "uppercase",
              letterSpacing: "-0.01em",
              margin: 0,
              color: BONE_WHITE,
            }}
          >
            {assessment.headline}
          </h3>
        </div>

        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "rgba(245, 241, 232, 0.9)" }}>
          {assessment.summary}
        </p>

        <div
          style={{
            borderTop: "1px solid rgba(245, 241, 232, 0.16)",
            paddingTop: 16,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: BLEED_RED_BRIGHT,
              marginBottom: 10,
            }}
          >
            Before your free consult
          </div>
          <ul
            style={{
              margin: 0,
              paddingLeft: 18,
              display: "flex",
              flexDirection: "column",
              gap: 8,
              fontSize: 14,
              lineHeight: 1.5,
              color: BONE_WHITE,
            }}
          >
            {assessment.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 12, paddingTop: 8 }}>
          <Link
            href={assessment.bookHref}
            className="btn-primary"
            style={{ width: "100%", fontSize: 14, padding: "14px 20px" }}
          >
            Start Free Coverup Consult →
          </Link>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: 8,
              fontSize: 12,
              color: "rgba(245, 241, 232, 0.78)",
              lineHeight: 1.5,
            }}
          >
            <span>
              Free in-person check · {formatUSD(DEPOSIT_MIN)} {DEPOSIT_POLICY} deposit only to book
            </span>
            <a
              href={telLink()}
              style={{ color: GOLD, textDecoration: "none", fontWeight: 700 }}
            >
              Call {SHOP.phone.display}
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .coverup-checker-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 28px;
          align-items: start;
        }
        .coverup-options-3 {
          display: grid;
          grid-template-columns: 1fr;
          gap: 10px;
        }
        @media (min-width: 640px) {
          .coverup-options-3 {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (min-width: 960px) {
          .coverup-checker-grid {
            grid-template-columns: 1.2fr 0.8fr;
            gap: 36px;
          }
        }
      `}</style>
    </div>
  );
}
