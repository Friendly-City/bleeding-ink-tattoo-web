"use client";

/**
 * OpenStatusBadge — live Eastern Time (Johnstown, PA) open/closed indicator.
 * Uses pure Intl.DateTimeFormat logic from src/lib/hours.ts and refreshes every minute.
 */

import { useEffect, useState } from "react";
import { BONE_WHITE } from "@/lib/constants";
import { getShopOpenStatus, type ShopOpenStatus } from "@/lib/hours";

export default function OpenStatusBadge() {
  const [status, setStatus] = useState<ShopOpenStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(getShopOpenStatus(new Date()));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const bg = status?.open ? "#2E7D32" : "#666666";
  const label = status?.label ?? "Tue–Sat 11 AM – 7 PM";

  return (
    <span
      aria-live="polite"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "3px 10px",
        background: bg,
        color: BONE_WHITE,
        fontSize: 12,
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: "0.04em",
        borderRadius: 2,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: 7,
          height: 7,
          background: BONE_WHITE,
          borderRadius: 4,
          display: "inline-block",
        }}
      />
      {label}
    </span>
  );
}
