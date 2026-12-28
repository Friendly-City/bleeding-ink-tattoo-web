"use client";

/**
 * AftercareTracker - interactive healing stage checker + 1-page print care sheet CTA.
 *
 * Uses pure UTC-date stage logic from @/lib/aftercare and Obsidian Atelier tokens.
 */

import { useState, useSyncExternalStore } from "react";
import { ArrowDown, Check, Printer, Warning } from "@phosphor-icons/react";
import {
  getHealingStage,
  getTodayNewYorkIso,
  shiftIsoDays,
} from "@/lib/aftercare";
import { SHOP } from "@/lib/constants";
import { cleanPunctuation, telLink } from "@/lib/utils";

const PRESETS = [
  { label: "Today", offsetDays: 0 },
  { label: "3 days ago", offsetDays: -3 },
  { label: "1 week ago", offsetDays: -7 },
  { label: "3 weeks ago", offsetDays: -21 },
] as const;

const subscribeNoop = () => () => {};
const getClientTodayIso = () => getTodayNewYorkIso();
const getServerTodayIso = () => "";

export default function AftercareTracker() {
  const todayIso = useSyncExternalStore(
    subscribeNoop,
    getClientTodayIso,
    getServerTodayIso
  );
  const [userDate, setUserDate] = useState<string | null>(null);

  const selectedDate = userDate ?? todayIso;
  const stage =
    selectedDate && todayIso ? getHealingStage(selectedDate, todayIso) : null;
  const isSettledOrUpcoming =
    stage?.stageId === "upcoming" || stage?.stageId === "settled";

  return (
    <section
      aria-labelledby="aftercare-tracker-heading"
      className="no-print bg-canvas pt-10 pb-4 sm:pt-12"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/15 bg-surface p-6 sm:p-8">
          {/* Header row */}
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                Healing Stage Tracker
              </div>
              <h2
                id="aftercare-tracker-heading"
                className="m-0 font-display text-2xl font-bold tracking-[-0.02em] leading-tight text-ink-primary sm:text-3xl"
              >
                Where are you in healing?
              </h2>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="btn-secondary shrink-0 border-white/40 hover:border-white/60"
            >
              <Printer size={18} weight="regular" aria-hidden="true" />
              <span>Print 1-Page Care Sheet</span>
            </button>
          </div>

          {/* Main grid */}
          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-8">
            {/* Left: Date input + quick-select pills */}
            <div className="space-y-5 lg:col-span-5">
              <div>
                <label
                  htmlFor="aftercare-tattoo-date"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-primary"
                >
                  Tattoo date
                </label>
                <input
                  id="aftercare-tattoo-date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setUserDate(e.target.value)}
                  className="form-input font-mono [color-scheme:dark]"
                />
              </div>

              <div>
                <div className="mb-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  Quick select
                </div>
                <div className="flex flex-wrap gap-2">
                  {PRESETS.map((preset) => {
                    const presetIso = todayIso
                      ? shiftIsoDays(todayIso, preset.offsetDays)
                      : null;
                    const pressed =
                      presetIso !== null && selectedDate === presetIso;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        aria-pressed={pressed}
                        disabled={!presetIso}
                        onClick={() => {
                          if (presetIso) setUserDate(presetIso);
                        }}
                        className={`min-h-[44px] rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-150 ${
                          pressed
                            ? "border-accent bg-accent text-white"
                            : "border-white/40 bg-surface-raised text-ink-primary hover:border-white/60"
                        } ${presetIso ? "cursor-pointer" : "cursor-default opacity-60"}`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="m-0 text-xs leading-relaxed text-ink-muted">
                Day counts use Eastern Time ({SHOP.address.city},{" "}
                {SHOP.address.state}). Unsure about how a spot is healing? Call{" "}
                <a
                  href={telLink()}
                  className="font-mono font-semibold text-accent-text underline underline-offset-4 transition-colors hover:text-ink-primary"
                >
                  {SHOP.phone.display}
                </a>
                .
              </p>
            </div>

            {/* Right: Active stage readout */}
            <div
              className={`flex flex-col gap-5 rounded-2xl border bg-surface-raised p-6 lg:col-span-7 ${
                stage
                  ? isSettledOrUpcoming
                    ? "border-white/25"
                    : "border-accent/50"
                  : "border-white/15"
              }`}
            >
              {/* Scoped aria-live region: label & headline only */}
              <div aria-live="polite" aria-atomic="true">
                {stage ? (
                  <>
                    <span
                      className={`inline-block rounded-full border px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.08em] ${
                        isSettledOrUpcoming
                          ? "border-white/30 bg-white/10 text-ink-primary"
                          : "border-accent/40 bg-accent/15 text-accent-text"
                      }`}
                    >
                      {cleanPunctuation(stage.label)}
                    </span>
                    <h3 className="mt-3 mb-0 font-display text-xl font-bold tracking-[-0.02em] leading-snug text-ink-primary sm:text-2xl">
                      {cleanPunctuation(stage.headline)}
                    </h3>
                  </>
                ) : (
                  <p className="m-0 text-sm leading-relaxed text-ink-secondary">
                    {selectedDate && todayIso
                      ? "Enter a valid calendar date to see your healing stage."
                      : "Pick your tattoo date to see your active healing stage."}
                  </p>
                )}
              </div>

              {stage && (
                <>
                  <div className="border-t border-white/10 pt-4">
                    <div className="mb-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-status-open">
                      {stage.stageId === "upcoming"
                        ? "Prep checklist"
                        : "Focus today"}
                    </div>
                    <ul className="m-0 flex list-none flex-col gap-2 p-0 text-sm leading-relaxed text-ink-primary">
                      {stage.todayFocus.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            size={16}
                            weight="bold"
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-status-open"
                          />
                          <span>{cleanPunctuation(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <div className="mb-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-accent-text">
                      Watch out for
                    </div>
                    <ul className="m-0 flex list-none flex-col gap-2 p-0 text-sm leading-relaxed text-ink-secondary">
                      {stage.cautions.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Warning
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

                  <div className="pt-1">
                    <a
                      href={`#${stage.anchorId}`}
                      className="btn-secondary border-white/40 px-4 py-2.5 text-xs hover:border-white/60"
                    >
                      <span>Jump to full section</span>
                      <ArrowDown size={14} weight="regular" aria-hidden="true" />
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
