"use client";

/**
 * AftercareTracker — interactive healing stage checker + print care sheet CTA.
 *
 * Uses pure UTC-date stage logic from @/lib/aftercare and pure inline styles
 * with verified WCAG AA/AAA brand tokens from @/lib/constants.
 */

import { useState, useSyncExternalStore } from "react";
import {
  BLEED_RED,
  BLEED_RED_BRIGHT,
  BONE_WHITE,
  GOLD,
  INK_BLACK,
  SHOP,
} from "@/lib/constants";
import {
  getHealingStage,
  getTodayNewYorkIso,
  shiftIsoDays,
} from "@/lib/aftercare";
import { telLink } from "@/lib/utils";

const PRESETS = [
  { label: "Today", offsetDays: 0 },
  { label: "3 days ago", offsetDays: -3 },
  { label: "1 week ago", offsetDays: -7 },
  { label: "3 weeks ago", offsetDays: -21 },
] as const;

const subscribeNoop = () => () => {};
const getClientTodayIso = () => getTodayNewYorkIso();
const getServerTodayIso = () => "";

function PrintIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 9V2h12v7" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" />
    </svg>
  );
}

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
  const accentBorder = isSettledOrUpcoming ? GOLD : BLEED_RED_BRIGHT;

  return (
    <section
      aria-labelledby="aftercare-tracker-heading"
      className="no-print"
      style={{
        padding: "32px 20px 0",
        background: INK_BLACK,
        color: BONE_WHITE,
      }}
    >
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          background: INK_BLACK,
          border: "2px solid rgba(245, 241, 232, 0.22)",
          padding: 24,
        }}
      >
        {/* Header row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 16,
            paddingBottom: 20,
            marginBottom: 24,
            borderBottom: "1px solid rgba(245, 241, 232, 0.16)",
          }}
        >
          <div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: GOLD,
                marginBottom: 6,
              }}
            >
              Healing Stage Tracker
            </div>
            <h2
              id="aftercare-tracker-heading"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(26px, 4vw, 36px)",
                margin: 0,
                lineHeight: 1.05,
                textTransform: "uppercase",
                letterSpacing: "-0.01em",
                color: BONE_WHITE,
              }}
            >
              Where are you in healing?
            </h2>
          </div>

          <button
            type="button"
            className="btn-ui"
            onClick={() => window.print()}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              minHeight: 44,
              padding: "10px 18px",
              background: BONE_WHITE,
              color: INK_BLACK,
              border: `2px solid ${BONE_WHITE}`,
              fontFamily: "var(--font-body)",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            <PrintIcon />
            <span>Print / Save Care Sheet</span>
          </button>
        </div>

        {/* Main grid */}
        <div className="aftercare-tracker-grid">
          {/* Left: Date input + quick-select pills */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div>
              <label
                htmlFor="aftercare-tattoo-date"
                style={{
                  display: "block",
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.03em",
                  textTransform: "uppercase",
                  color: BONE_WHITE,
                  marginBottom: 8,
                }}
              >
                Tattoo date
              </label>
              <input
                id="aftercare-tattoo-date"
                type="date"
                value={selectedDate}
                onChange={(e) => setUserDate(e.target.value)}
                style={{
                  width: "100%",
                  minHeight: 46,
                  padding: "10px 14px",
                  fontFamily: "var(--font-body)",
                  fontSize: 16,
                  background: BONE_WHITE,
                  color: INK_BLACK,
                  border: `2px solid ${BONE_WHITE}`,
                  colorScheme: "light",
                }}
              />
            </div>

            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "rgba(245, 241, 232, 0.8)",
                  marginBottom: 8,
                }}
              >
                Quick select
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                }}
              >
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
                      style={{
                        minHeight: 44,
                        padding: "8px 14px",
                        fontFamily: "var(--font-body)",
                        fontSize: 13,
                        fontWeight: 700,
                        letterSpacing: "0.02em",
                        background: pressed ? BLEED_RED : "transparent",
                        color: BONE_WHITE,
                        border: `2px solid ${
                          pressed ? BLEED_RED : "rgba(245, 241, 232, 0.45)"
                        }`,
                        cursor: presetIso ? "pointer" : "default",
                        opacity: presetIso ? 1 : 0.6,
                        transition: "background 0.15s ease, border-color 0.15s ease",
                      }}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <p
              style={{
                margin: 0,
                fontSize: 13,
                lineHeight: 1.55,
                color: "rgba(245, 241, 232, 0.78)",
              }}
            >
              Day counts use Eastern Time ({SHOP.address.city}, {SHOP.address.state}).
              Unsure about how a spot is healing? Call{" "}
              <a
                href={telLink()}
                style={{
                  color: GOLD,
                  fontWeight: 700,
                  textDecoration: "underline",
                  textUnderlineOffset: 3,
                }}
              >
                {SHOP.phone.display}
              </a>
              .
            </p>
          </div>

          {/* Right: Active stage readout */}
          <div
            style={{
              background: INK_BLACK,
              border: `2px solid ${stage ? accentBorder : "rgba(245, 241, 232, 0.25)"}`,
              padding: 20,
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            {/* Concise aria-live region — label & headline only */}
            <div aria-live="polite" aria-atomic="true">
              {stage ? (
                <>
                  <span
                    style={{
                      display: "inline-block",
                      padding: "4px 10px",
                      marginBottom: 10,
                      fontSize: 11,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      background: isSettledOrUpcoming ? GOLD : BLEED_RED,
                      color: isSettledOrUpcoming ? INK_BLACK : BONE_WHITE,
                    }}
                  >
                    {stage.label}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(22px, 3vw, 28px)",
                      lineHeight: 1.08,
                      margin: 0,
                      textTransform: "uppercase",
                      letterSpacing: "-0.01em",
                      color: BONE_WHITE,
                    }}
                  >
                    {stage.headline}
                  </h3>
                </>
              ) : (
                <p
                  style={{
                    margin: 0,
                    fontSize: 15,
                    lineHeight: 1.5,
                    color: BONE_WHITE,
                  }}
                >
                  {selectedDate && todayIso
                    ? "Enter a valid calendar date to see your healing stage."
                    : "Pick your tattoo date to see your active healing stage."}
                </p>
              )}
            </div>

            {stage && (
              <>
                <div>
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.12em",
                      color: GOLD,
                      marginBottom: 8,
                    }}
                  >
                    {stage.stageId === "upcoming"
                      ? "Prep checklist"
                      : "Focus today"}
                  </div>
                  <ul
                    style={{
                      margin: 0,
                      padding: 0,
                      listStyle: "none",
                      fontSize: 14,
                      lineHeight: 1.55,
                      color: BONE_WHITE,
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                    }}
                  >
                    {stage.todayFocus.map((item) => (
                      <li
                        key={item}
                        style={{ paddingLeft: 16, position: "relative" }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: 0,
                            top: 0,
                            color: GOLD,
                            fontWeight: 700,
                          }}
                        >
                          ▸
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.12em",
                      color: BLEED_RED_BRIGHT,
                      marginBottom: 8,
                    }}
                  >
                    Watch out for
                  </div>
                  <ul
                    style={{
                      margin: 0,
                      padding: 0,
                      listStyle: "none",
                      fontSize: 14,
                      lineHeight: 1.55,
                      color: BONE_WHITE,
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                    }}
                  >
                    {stage.cautions.map((item) => (
                      <li
                        key={item}
                        style={{ paddingLeft: 16, position: "relative" }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            position: "absolute",
                            left: 0,
                            top: 0,
                            color: BLEED_RED_BRIGHT,
                            fontWeight: 700,
                          }}
                        >
                          !
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ paddingTop: 4 }}>
                  <a
                    href={`#${stage.anchorId}`}
                    className="btn-secondary-dark"
                    style={{
                      padding: "10px 18px",
                      fontSize: 13,
                      minHeight: 44,
                      display: "inline-flex",
                      alignItems: "center",
                    }}
                  >
                    Jump to full section ↓
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .aftercare-tracker-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
          align-items: start;
        }
        @media (min-width: 860px) {
          .aftercare-tracker-grid {
            grid-template-columns: 0.9fr 1.1fr;
            gap: 28px;
          }
        }
      `}</style>
    </section>
  );
}
