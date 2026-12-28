"use client";

/**
 * CoverupReadinessChecker - interactive 4-question self-check on /coverups.
 *
 * Uses Obsidian Atelier surface tokens, semantic <fieldset>/<legend> groups,
 * WCAG AA/AAA contrast borders, scoped aria-live on the verdict badge & headline,
 * and hands straight off to /book?service=coverups.
 */

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle,
  Info,
  Phone,
} from "@phosphor-icons/react";
import { DEPOSIT_MIN, DEPOSIT_POLICY, SHOP } from "@/lib/constants";
import {
  evaluateCoverupReadiness,
  type CoverupAnswers,
  type CoverupStyleGoal,
  type CoverupVerdict,
  type InkDensity,
} from "@/lib/coverup";
import { cleanPunctuation, formatUSD, telLink } from "@/lib/utils";

const INITIAL_ANSWERS: CoverupAnswers = {
  inkDensity: "medium",
  openToLarger: true,
  styleGoal: "black-grey",
  hadLaser: false,
};

const DENSITY_OPTIONS: { value: InkDensity; label: string; hint: string }[] = [
  {
    value: "light",
    label: "Light / Faded",
    hint: "Old grey, washed out, or fine line",
  },
  {
    value: "medium",
    label: "Medium",
    hint: "Visible color, shading, or normal lines",
  },
  {
    value: "heavy-black",
    label: "Heavy Black",
    hint: "Solid dark tribal, lettering, or blackout",
  },
];

const STYLE_OPTIONS: {
  value: CoverupStyleGoal;
  label: string;
  hint: string;
}[] = [
  {
    value: "black-grey",
    label: "Black & Grey",
    hint: "Realism, shadows, horror, smoke",
  },
  {
    value: "color",
    label: "Color",
    hint: "Deep crimson, teal, saturated tones",
  },
  {
    value: "unsure",
    label: "Open / Unsure",
    hint: "Let us plan what covers cleanest",
  },
];

const VERDICT_META: Record<
  CoverupVerdict,
  { badge: string; badgeClass: string; borderClass: string }
> = {
  "strong-candidate": {
    badge: "Strong Candidate",
    badgeClass: "border-accent/40 bg-accent/15 text-accent-text",
    borderClass: "border-accent/50",
  },
  "consult-recommended": {
    badge: "Consult Recommended",
    badgeClass: "border-white/30 bg-white/10 text-ink-primary",
    borderClass: "border-white/25",
  },
  "laser-may-help": {
    badge: "Laser May Help First",
    badgeClass: "border-white/30 bg-white/10 text-ink-primary",
    borderClass: "border-white/25",
  },
};

function choiceButtonClass(selected: boolean): string {
  return selected
    ? "flex min-h-[44px] cursor-pointer flex-col items-start gap-1 rounded-xl border border-accent-hover bg-accent-hover p-3.5 text-left text-white transition-colors duration-150 sm:p-4"
    : "flex min-h-[44px] cursor-pointer flex-col items-start gap-1 rounded-xl border border-white/40 bg-surface-raised p-3.5 text-left text-ink-primary transition-colors duration-150 hover:border-white/60 sm:p-4";
}

export default function CoverupReadinessChecker() {
  const [answers, setAnswers] = useState<CoverupAnswers>(INITIAL_ANSWERS);
  const assessment = evaluateCoverupReadiness(answers);
  const meta = VERDICT_META[assessment.verdict];

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left: 4-question form */}
      <div className="space-y-6 lg:col-span-7">
        {/* Q1: Ink density */}
        <fieldset className="m-0 border-0 p-0">
          <legend className="mb-3 p-0 font-display text-lg font-bold tracking-[-0.01em] text-ink-primary sm:text-xl">
            1. How dark is the old tattoo?
          </legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {DENSITY_OPTIONS.map((opt) => {
              const selected = answers.inkDensity === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, inkDensity: opt.value }))
                  }
                  className={choiceButtonClass(selected)}
                >
                  <span className="text-sm font-semibold leading-snug">
                    {opt.label}
                  </span>
                  <span
                    className={`text-xs leading-snug ${
                      selected ? "text-white" : "text-ink-secondary"
                    }`}
                  >
                    {opt.hint}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Q2: Open to larger */}
        <fieldset className="m-0 border-0 p-0">
          <legend className="mb-3 p-0 font-display text-lg font-bold tracking-[-0.01em] text-ink-primary sm:text-xl">
            2. Open to going 2-3x larger?
          </legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              {
                value: true,
                label: "Yes, open to larger",
                hint: "Gives fresh art room to breathe",
              },
              {
                value: false,
                label: "No, keep similar size",
                hint: "Tighter design constraints",
              },
            ].map((opt) => {
              const selected = answers.openToLarger === opt.value;
              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, openToLarger: opt.value }))
                  }
                  className={choiceButtonClass(selected)}
                >
                  <span className="text-sm font-semibold leading-snug">
                    {opt.label}
                  </span>
                  <span
                    className={`text-xs leading-snug ${
                      selected ? "text-white" : "text-ink-secondary"
                    }`}
                  >
                    {opt.hint}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Q3: Style goal */}
        <fieldset className="m-0 border-0 p-0">
          <legend className="mb-3 p-0 font-display text-lg font-bold tracking-[-0.01em] text-ink-primary sm:text-xl">
            3. What style are you aiming for?
          </legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {STYLE_OPTIONS.map((opt) => {
              const selected = answers.styleGoal === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, styleGoal: opt.value }))
                  }
                  className={choiceButtonClass(selected)}
                >
                  <span className="text-sm font-semibold leading-snug">
                    {opt.label}
                  </span>
                  <span
                    className={`text-xs leading-snug ${
                      selected ? "text-white" : "text-ink-secondary"
                    }`}
                  >
                    {opt.hint}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Q4: Had laser */}
        <fieldset className="m-0 border-0 p-0">
          <legend className="mb-3 p-0 font-display text-lg font-bold tracking-[-0.01em] text-ink-primary sm:text-xl">
            4. Any laser lightening yet?
          </legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              {
                value: false,
                label: "No laser sessions",
                hint: "Original untouched ink",
              },
              {
                value: true,
                label: "Yes, had laser",
                hint: "Already faded or in progress",
              },
            ].map((opt) => {
              const selected = answers.hadLaser === opt.value;
              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, hadLaser: opt.value }))
                  }
                  className={choiceButtonClass(selected)}
                >
                  <span className="text-sm font-semibold leading-snug">
                    {opt.label}
                  </span>
                  <span
                    className={`text-xs leading-snug ${
                      selected ? "text-white" : "text-ink-secondary"
                    }`}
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
        className={`flex flex-col gap-5 rounded-2xl border bg-surface p-6 sm:p-8 lg:col-span-5 ${meta.borderClass}`}
      >
        {/* Scoped aria-live region: verdict badge & headline only */}
        <div aria-live="polite" aria-atomic="true">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.08em] ${meta.badgeClass}`}
          >
            {assessment.verdict === "strong-candidate" ? (
              <CheckCircle size={14} weight="fill" aria-hidden="true" />
            ) : (
              <Info size={14} weight="regular" aria-hidden="true" />
            )}
            <span>{meta.badge}</span>
          </span>
          <h3 className="mt-3 mb-0 font-display text-2xl font-bold tracking-[-0.02em] leading-tight text-ink-primary sm:text-3xl">
            {cleanPunctuation(assessment.headline)}
          </h3>
        </div>

        <p className="m-0 text-sm leading-relaxed text-ink-secondary sm:text-base">
          {cleanPunctuation(assessment.summary)}
        </p>

        <div className="border-t border-white/10 pt-5">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
            Before your free consult
          </div>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-sm leading-relaxed text-ink-primary">
            {assessment.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check
                  size={16}
                  weight="bold"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-accent-text"
                />
                <span>{cleanPunctuation(item)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto space-y-3 border-t border-white/10 pt-5">
          <Link href={assessment.bookHref} className="btn-primary w-full">
            <span>Start Free Coverup Consult</span>
            <ArrowRight size={16} weight="regular" aria-hidden="true" />
          </Link>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs leading-relaxed text-ink-muted">
            <span>
              Free in-person check ·{" "}
              <span className="font-mono text-ink-secondary">
                {formatUSD(DEPOSIT_MIN)}
              </span>{" "}
              {DEPOSIT_POLICY} deposit only to book
            </span>
            <a
              href={telLink()}
              className="inline-flex items-center gap-1.5 font-mono font-semibold text-accent-text no-underline transition-colors hover:text-ink-primary"
            >
              <Phone size={14} weight="regular" aria-hidden="true" />
              <span>Call {SHOP.phone.display}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
