// No <html> or <body> wrapper here (Next.js 16 App Router rule).
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

const QUICK_LINKS = [
  { href: "/portfolio", label: "Portfolio", desc: "Recent work" },
  { href: "/book", label: "Book Now", desc: "Free consultation" },
  { href: "/artists", label: "Artists", desc: "Meet Isiah + Courtney" },
  { href: "/aftercare", label: "Aftercare", desc: "How to heal your tattoo" },
];

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100dvh-200px)] flex-col items-center justify-center gap-6 bg-canvas px-5 pt-32 pb-16 text-center sm:px-6">
      <p className="m-0 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-text">
        Error 404
      </p>

      <h1 className="m-0 font-display text-5xl font-bold tracking-[-0.03em] leading-[0.95] text-ink-primary sm:text-7xl lg:text-8xl">
        Lost in the ink
      </h1>

      <p className="m-0 max-w-md text-base leading-relaxed text-ink-secondary sm:text-lg">
        That page does not exist, or it moved. Try one of these instead.
      </p>

      <div className="mt-2 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
        {QUICK_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-surface p-4 text-left no-underline transition-colors hover:border-white/25"
          >
            <div>
              <div className="font-display text-base font-bold text-ink-primary transition-colors group-hover:text-accent-text">
                {link.label}
              </div>
              <div className="mt-0.5 text-xs text-ink-muted">{link.desc}</div>
            </div>
            <ArrowRight
              size={16}
              weight="regular"
              aria-hidden="true"
              className="shrink-0 text-ink-muted transition-colors group-hover:text-accent-text"
            />
          </Link>
        ))}
      </div>

      <Link href="/" className="btn-primary mt-2 whitespace-nowrap">
        <span>Back to home</span>
        <ArrowRight size={16} weight="regular" aria-hidden="true" />
      </Link>
    </div>
  );
}
