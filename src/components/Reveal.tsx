"use client";

/**
 * Reveal - progressive once-on-enter IntersectionObserver wrapper.
 * Renders visible in SSR/no-JS and above the fold; only hides below-the-fold
 * blocks on client mount and reveals at threshold 0.01. Zero scroll listeners.
 */

import { useEffect, useRef, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

export default function Reveal({
  children,
  delayMs = 0,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      return;
    }

    // Never hide content already in or above the viewport on mount
    if (el.getBoundingClientRect().top < window.innerHeight * 0.98) {
      return;
    }

    el.style.opacity = "0";
    el.style.transform = "translateY(12px)";

    const reveal = () => {
      el.style.transition = `opacity 450ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 450ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`;
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            window.requestAnimationFrame(reveal);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      el.style.opacity = "";
      el.style.transform = "";
      el.style.transition = "";
    };
  }, [delayMs]);

  return (
    <div
      ref={ref}
      className={`reveal-block motion-reduce:transition-none ${className}`.trim()}
    >
      {children}
    </div>
  );
}
