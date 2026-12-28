"use client";

/**
 * Navbar - Obsidian Atelier floating frosted-glass capsule header.
 *
 * - Zero scroll listeners
 * - 5 primary links + keyboard-accessible More popover + phone icon + Book Now pill
 * - Accessible full-screen mobile drawer with focus trap, Escape close, and focus restore
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CaretDown, List, Phone, X } from "@phosphor-icons/react";
import { SHOP } from "@/lib/constants";
import { telLink } from "@/lib/utils";
import OpenStatusBadge from "@/components/OpenStatusBadge";

const PRIMARY_LINKS = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/artists", label: "Artists" },
  { href: "/coverups", label: "Coverups" },
  { href: "/services", label: "Services" },
  { href: "/aftercare", label: "Aftercare" },
] as const;

const MORE_LINKS = [
  { href: "/flash", label: "Walk-Ins & Flash" },
  { href: "/pricing", label: "Pricing" },
  { href: "/guides", label: "Guides" },
  { href: "/gift-cards", label: "Gift Cards" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const moreContainerRef = useRef<HTMLDivElement>(null);
  const moreBtnRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasDrawerOpenRef = useRef(false);

  const isCurrent = (href: string) =>
    pathname === href || (pathname?.startsWith(`${href}/`) ?? false);

  const isMoreActive = MORE_LINKS.some((link) => isCurrent(link.href));

  // Close More popover on click outside or Escape
  useEffect(() => {
    if (!moreOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        moreContainerRef.current &&
        !moreContainerRef.current.contains(e.target as Node)
      ) {
        setMoreOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        moreBtnRef.current?.focus();
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [moreOpen]);

  // Body scroll lock + focus management for mobile drawer
  useEffect(() => {
    if (drawerOpen) {
      wasDrawerOpenRef.current = true;
      document.body.style.overflow = "hidden";
      closeBtnRef.current?.focus();
    } else {
      document.body.style.overflow = "";
      if (wasDrawerOpenRef.current) {
        wasDrawerOpenRef.current = false;
        menuBtnRef.current?.focus();
      }
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  // Escape key & focus trap while mobile drawer is open
  useEffect(() => {
    if (!drawerOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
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

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header className="no-print pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:px-6">
        <nav
          aria-label="Main"
          className="pointer-events-auto mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 rounded-full border border-white/10 bg-surface/80 px-4 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:h-[60px] sm:px-5"
        >
          {/* Wordmark */}
          <Link
            href="/"
            aria-label="Bleeding Ink - Home"
            className="shrink-0 whitespace-nowrap font-display text-lg font-bold uppercase tracking-[-0.03em] text-ink-primary no-underline sm:text-xl"
          >
            Bleeding <span className="text-accent-text">Ink</span>
            <span
              aria-hidden="true"
              className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-accent align-super"
            />
          </Link>

          {/* Desktop Center Navigation (>= 1024px) */}
          <div className="hidden items-center gap-1 lg:flex">
            {PRIMARY_LINKS.map((link) => {
              const active = isCurrent(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-white/10 text-ink-primary"
                      : "text-ink-secondary hover:bg-white/5 hover:text-ink-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            {/* More Disclosure */}
            <div
              ref={moreContainerRef}
              className="relative"
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setMoreOpen(false);
                }
              }}
            >
              <button
                ref={moreBtnRef}
                id="nav-more-btn"
                type="button"
                aria-expanded={moreOpen}
                aria-controls="nav-more-menu"
                onClick={() => setMoreOpen((prev) => !prev)}
                className={`inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  isMoreActive || moreOpen
                    ? "bg-white/10 text-ink-primary"
                    : "text-ink-secondary hover:bg-white/5 hover:text-ink-primary"
                }`}
              >
                <span>More</span>
                <CaretDown
                  size={14}
                  weight="regular"
                  aria-hidden="true"
                  className={`transition-transform duration-150 ${
                    moreOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {moreOpen && (
                <div
                  id="nav-more-menu"
                  className="absolute right-0 top-full mt-3 w-56 rounded-2xl border border-white/10 bg-surface/95 p-2 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl"
                >
                  {MORE_LINKS.map((link) => {
                    const active = isCurrent(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMoreOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium no-underline transition-colors ${
                          active
                            ? "bg-white/10 text-accent-text"
                            : "text-ink-secondary hover:bg-white/5 hover:text-ink-primary"
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Desktop Right Actions (>= 1024px) */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            <a
              href={telLink()}
              aria-label={`Call ${SHOP.phone.display}`}
              title={`Call ${SHOP.phone.display}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/5 text-ink-primary transition-colors hover:border-white/60 hover:bg-white/10"
            >
              <Phone size={18} weight="regular" aria-hidden="true" />
            </a>
            <Link
              href="/book"
              className="whitespace-nowrap rounded-full bg-accent px-5 py-2.5 text-sm font-semibold tracking-tight text-white no-underline transition-all duration-150 hover:bg-accent-hover active:scale-[0.98]"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile & Tablet Right Controls (< 1024px) */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/book"
              className="hidden whitespace-nowrap rounded-full bg-accent px-4 py-2 text-xs font-semibold tracking-tight text-white no-underline transition-colors hover:bg-accent-hover sm:inline-flex"
            >
              Book Now
            </Link>
            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-white/5 text-ink-primary transition-colors hover:border-white/60 hover:bg-white/10"
            >
              <List size={20} weight="regular" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen Mobile Drawer */}
      {drawerOpen && (
        <div
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="no-print fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-canvas/95 px-5 py-5 backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <Link
              href="/"
              onClick={() => setDrawerOpen(false)}
              className="font-display text-xl font-bold uppercase tracking-[-0.03em] text-ink-primary no-underline"
            >
              Bleeding <span className="text-accent-text">Ink</span>
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-surface text-ink-primary transition-colors hover:border-white/60 hover:bg-surface-raised"
            >
              <X size={20} weight="regular" aria-hidden="true" />
            </button>
          </div>

          <div className="py-4">
            <OpenStatusBadge />
          </div>

          <nav aria-label="Mobile" className="flex flex-col gap-6">
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Studio
              </div>
              <div className="flex flex-col">
                {PRIMARY_LINKS.map((link) => {
                  const active = isCurrent(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setDrawerOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`border-b border-white/10 py-3 font-display text-2xl font-bold tracking-[-0.02em] no-underline transition-colors ${
                        active ? "text-accent-text" : "text-ink-primary hover:text-accent-text"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                More
              </div>
              <div className="grid grid-cols-2 gap-2">
                {MORE_LINKS.map((link) => {
                  const active = isCurrent(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setDrawerOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`rounded-xl border px-3.5 py-2.5 text-sm font-medium no-underline transition-colors ${
                        active
                          ? "border-accent/40 bg-surface-raised text-accent-text"
                          : "border-white/10 bg-surface text-ink-secondary hover:border-white/20 hover:text-ink-primary"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </nav>

          <div className="mt-auto flex flex-col gap-3 pt-8">
            <Link
              href="/book"
              onClick={() => setDrawerOpen(false)}
              className="flex w-full items-center justify-center rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-accent-hover"
            >
              Book Now
            </Link>
            <a
              href={telLink()}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-surface px-6 py-3.5 text-sm font-semibold text-ink-primary no-underline transition-colors hover:border-white/60 hover:bg-surface-raised"
            >
              <Phone size={18} weight="regular" aria-hidden="true" />
              <span>Call {SHOP.phone.display}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
