/**
 * Navbar — site header with sticky backdrop, accessible mobile drawer, tap-to-call.
 *
 * - Wordmark uses BLEED_RED_BRIGHT (#E63946, 4.75:1 on INK_BLACK)
 * - Includes all top-level pages (including /pricing and /about)
 * - Collapses cleanly to hamburger below 1024px so desktop nav stays single-line
 * - Focus moves into drawer on open and restores to menu button on close
 */

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BLEED_RED, BLEED_RED_BRIGHT, BONE_WHITE, INK_BLACK, SHOP } from "@/lib/constants";
import { telLink } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/artists",   label: "Artists" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services",  label: "Services" },
  { href: "/pricing",   label: "Pricing" },
  { href: "/aftercare", label: "Aftercare" },
  { href: "/faq",       label: "FAQ" },
  { href: "/about",     label: "About" },
  { href: "/contact",   label: "Contact" },
  { href: "/book",      label: "Book" },
] as const;

function PhoneIcon() {
  return (
    <svg
      width="15"
      height="15"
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
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  // Sticky scroll behavior — backdrop after 32px scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Body scroll lock + focus management when mobile drawer opens/closes
  useEffect(() => {
    if (drawerOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = "hidden";
      closeBtnRef.current?.focus();
    } else {
      document.body.style.overflow = "";
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuBtnRef.current?.focus();
      }
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  // Escape key & focus trap while drawer is open
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        return;
      }
      if (e.key === "Tab") {
        const drawer = document.getElementById("mobile-drawer");
        if (!drawer) return;
        const focusable = drawer.querySelectorAll<HTMLElement>(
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
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const headerStyle: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    background: scrolled ? "rgba(10, 10, 10, 0.96)" : "transparent",
    backdropFilter: scrolled ? "blur(10px)" : "none",
    WebkitBackdropFilter: scrolled ? "blur(10px)" : "none",
    transition: "background 0.2s ease",
    borderBottom: scrolled ? "1px solid rgba(230, 57, 70, 0.3)" : "none",
  };

  const isCurrent = (href: string) =>
    pathname === href || (pathname?.startsWith(`${href}/`) ?? false);

  return (
    <>
      <header style={headerStyle}>
        <nav
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "14px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
          aria-label="Main"
        >
          {/* Wordmark — Anton display font */}
          <Link
            href="/"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 26,
              fontWeight: 400,
              letterSpacing: "-0.02em",
              color: BONE_WHITE,
              textDecoration: "none",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
            aria-label="Bleeding Ink — Home"
          >
            Bleeding <span style={{ color: BLEED_RED_BRIGHT }}>Ink</span>
          </Link>

          {/* Center nav (desktop >= 1024px) */}
          <div
            className="desktop-nav"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            {NAV_LINKS.map((link) => {
              const active = isCurrent(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="nav-link"
                  aria-current={active ? "page" : undefined}
                  style={{
                    opacity: active ? 1 : 0.85,
                    borderBottom: active ? `2px solid ${BLEED_RED_BRIGHT}` : "2px solid transparent",
                    paddingBottom: 4,
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right side — tap-to-call (desktop >= 1024px) */}
          <a
            href={telLink()}
            className="desktop-cta btn-ui"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "9px 14px",
              background: BLEED_RED,
              color: BONE_WHITE,
              textDecoration: "none",
              fontWeight: 700,
              fontSize: 13,
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              border: `2px solid ${BLEED_RED}`,
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            <PhoneIcon />
            <span>{SHOP.phone.display}</span>
          </a>

          {/* Hamburger (mobile & tablet < 1024px) */}
          <button
            ref={menuBtnRef}
            type="button"
            className="mobile-menu-btn"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            style={{
              display: "none",
              alignItems: "center",
              justifyContent: "center",
              width: 44,
              height: 44,
              background: "transparent",
              border: `2px solid ${BONE_WHITE}`,
              color: BONE_WHITE,
              cursor: "pointer",
              padding: 0,
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </nav>
      </header>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          id="mobile-drawer"
          style={{
            position: "fixed",
            inset: 0,
            background: INK_BLACK,
            zIndex: 100,
            display: "flex",
            flexDirection: "column",
            padding: "20px 24px",
            overflowY: "auto",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <Link
              href="/"
              onClick={() => setDrawerOpen(false)}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 28,
                color: BONE_WHITE,
                textTransform: "uppercase",
                letterSpacing: "-0.02em",
                textDecoration: "none",
              }}
            >
              Bleeding <span style={{ color: BLEED_RED_BRIGHT }}>Ink</span>
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
              style={{
                width: 44,
                height: 44,
                background: "transparent",
                border: `2px solid ${BONE_WHITE}`,
                color: BONE_WHITE,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 0,
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            </button>
          </div>

          <nav style={{ display: "flex", flexDirection: "column", gap: 0 }} aria-label="Mobile">
            {NAV_LINKS.map((link) => {
              const active = isCurrent(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  aria-current={active ? "page" : undefined}
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 32,
                    color: active ? BLEED_RED_BRIGHT : BONE_WHITE,
                    textDecoration: "none",
                    textTransform: "uppercase",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(245, 241, 232, 0.14)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div style={{ marginTop: "auto", paddingTop: 28 }}>
            <a
              href={telLink()}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                width: "100%",
                padding: "16px 24px",
                background: BLEED_RED,
                color: BONE_WHITE,
                textDecoration: "none",
                fontWeight: 700,
                fontSize: 16,
                letterSpacing: "0.02em",
                textTransform: "uppercase",
              }}
            >
              <PhoneIcon />
              <span>Call {SHOP.phone.display}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
