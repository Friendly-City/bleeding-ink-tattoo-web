"use client";

/**
 * MobileStickyCTA — fixed bottom bar visible on mobile (< 769px).
 *
 * Uses a ref for lastScrollY so the scroll listener mounts once (zero churn).
 * Hidden on /book where the consultation form is already on screen.
 */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { telLink } from "@/lib/utils";
import { SHOP, BLEED_RED, BONE_WHITE } from "@/lib/constants";

export default function MobileStickyCTA() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      if (current < 64) {
        setVisible(true);
      } else if (current > lastScrollY.current + 10) {
        setVisible(false);
      } else if (current < lastScrollY.current - 10) {
        setVisible(true);
      }
      lastScrollY.current = current;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/book") return null;

  return (
    <nav
      aria-label="Mobile quick actions"
      className="mobile-sticky-cta"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: "rgba(10, 10, 10, 0.96)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderTop: `2px solid ${BLEED_RED}`,
        padding: "12px 16px",
        paddingBottom: "max(12px, env(safe-area-inset-bottom))",
        display: "flex",
        gap: 10,
        transform: visible ? "translateY(0)" : "translateY(100%)",
        transition: "transform 0.25s ease",
        boxShadow: "0 -4px 20px rgba(0, 0, 0, 0.4)",
      }}
    >
      <a
        href={telLink()}
        style={{
          flex: "0 0 auto",
          padding: "12px 16px",
          background: "transparent",
          border: `2px solid ${BONE_WHITE}`,
          color: BONE_WHITE,
          textDecoration: "none",
          fontSize: 13,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          display: "flex",
          alignItems: "center",
          gap: 6,
          whiteSpace: "nowrap",
        }}
        aria-label={`Call ${SHOP.phone.display}`}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        Call
      </a>
      <Link
        href="/book"
        style={{
          flex: 1,
          padding: "12px 16px",
          background: BLEED_RED,
          color: BONE_WHITE,
          textDecoration: "none",
          fontSize: 13,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          textAlign: "center",
          whiteSpace: "nowrap",
        }}
      >
        Book Free Consultation
      </Link>
    </nav>
  );
}
