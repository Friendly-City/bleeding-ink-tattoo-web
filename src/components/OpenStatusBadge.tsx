"use client";

/**
 * OpenStatusBadge - live Eastern Time (Johnstown, PA) open/closed indicator.
 * Uses pure Intl.DateTimeFormat logic from src/lib/hours.ts and refreshes every minute.
 */

import { useEffect, useState } from "react";
import { Clock } from "@phosphor-icons/react";
import { getShopOpenStatus, type ShopOpenStatus } from "@/lib/hours";

export default function OpenStatusBadge() {
  const [status, setStatus] = useState<ShopOpenStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(getShopOpenStatus(new Date()));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const isOpen = status?.open ?? false;
  const label = status?.label ?? "Tue-Sat 11 AM - 7 PM";

  return (
    <span
      aria-live="polite"
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs font-medium tracking-tight ${
        isOpen
          ? "border-status-open/30 bg-status-open/10 text-status-open"
          : "border-white/15 bg-surface-raised/80 text-ink-secondary"
      }`}
    >
      {isOpen ? (
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full bg-status-open shadow-[0_0_8px_rgba(52,211,153,0.65)]"
        />
      ) : (
        <Clock size={13} weight="regular" aria-hidden="true" className="shrink-0 text-ink-muted" />
      )}
      <span>{label}</span>
    </span>
  );
}
