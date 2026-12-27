/**
 * Pure, testable Eastern Time (America/New_York) shop open/closed calculator.
 *
 * Uses Intl.DateTimeFormat#formatToParts so results are deterministic across
 * browsers, Node, and Cloudflare Workers regardless of the host timezone.
 */

import { SHOP } from "@/lib/constants";

export interface ParsedHoursRange {
  open: number;  // minutes since midnight
  close: number; // minutes since midnight
}

export interface ShopOpenStatus {
  open: boolean;
  closingSoon: boolean;
  label: string;
}

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export function parseHoursRange(range: string | undefined): ParsedHoursRange | null {
  if (!range || range.toLowerCase() === "closed") return null;
  const match = range.match(
    /(\d{1,2}):(\d{2})\s*(AM|PM)\s*[–\-]\s*(\d{1,2}):(\d{2})\s*(AM|PM)/i
  );
  if (!match) return null;
  const [, sh, sm, sp, eh, em, ep] = match;
  if (!sh || !sm || !sp || !eh || !em || !ep) return null;

  const toMinutes = (h: string, m: string, meridiem: string) => {
    let hh = parseInt(h, 10);
    if (meridiem.toUpperCase() === "PM" && hh !== 12) hh += 12;
    if (meridiem.toUpperCase() === "AM" && hh === 12) hh = 0;
    return hh * 60 + parseInt(m, 10);
  };

  return { open: toMinutes(sh, sm, sp), close: toMinutes(eh, em, ep) };
}

export function formatMinutes12h(totalMinutes: number): string {
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  const ampm = h >= 12 ? "PM" : "AM";
  const hh12 = h % 12 === 0 ? 12 : h % 12;
  return `${hh12}:${m.toString().padStart(2, "0")} ${ampm}`;
}

export function getNewYorkClock(now: Date = new Date()): { dayIndex: number; minutes: number } {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  const parts = formatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Sunday";
  const hour = parseInt(parts.find((p) => p.type === "hour")?.value ?? "0", 10);
  const minute = parseInt(parts.find((p) => p.type === "minute")?.value ?? "0", 10);

  const dayIndex = WEEKDAYS.indexOf(weekday as (typeof WEEKDAYS)[number]);
  return {
    dayIndex: dayIndex >= 0 ? dayIndex : 0,
    minutes: (Number.isNaN(hour) ? 0 : hour % 24) * 60 + (Number.isNaN(minute) ? 0 : minute),
  };
}

export function getShopOpenStatus(now: Date = new Date()): ShopOpenStatus {
  const { dayIndex, minutes } = getNewYorkClock(now);
  const today = SHOP.hours[dayIndex];
  const todayRange = parseHoursRange(today?.hours);

  // 1. Currently open today
  if (todayRange && minutes >= todayRange.open && minutes < todayRange.close) {
    const remaining = todayRange.close - minutes;
    const closingSoon = remaining <= 60;
    return {
      open: true,
      closingSoon,
      label: closingSoon
        ? `Closing soon · ${formatMinutes12h(todayRange.close)}`
        : `Open now · closes ${formatMinutes12h(todayRange.close)}`,
    };
  }

  // 2. Opens later today (e.g., Tuesday 9:00 AM -> opens today 11:00 AM)
  if (todayRange && minutes < todayRange.open) {
    return {
      open: false,
      closingSoon: false,
      label: `Closed · opens today ${formatMinutes12h(todayRange.open)}`,
    };
  }

  // 3. Closed for today (Sun/Mon or past closing time) -> find next open day
  for (let offset = 1; offset <= 7; offset++) {
    const nextIdx = (dayIndex + offset) % 7;
    const next = SHOP.hours[nextIdx];
    const nextRange = parseHoursRange(next?.hours);
    if (next && nextRange) {
      const dayLabel = offset === 1 ? "tomorrow" : next.day;
      return {
        open: false,
        closingSoon: false,
        label: `Closed · opens ${dayLabel} ${formatMinutes12h(nextRange.open)}`,
      };
    }
  }

  return { open: false, closingSoon: false, label: "Closed" };
}
