/**
 * PageHeader - Compact Obsidian Atelier editorial header for inner pages.
 * Server Component. Includes embedded JSON-LD breadcrumbs and clean typographic hierarchy.
 */

import type { ReactNode } from "react";
import Breadcrumbs, { type BreadcrumbItem } from "@/components/Breadcrumbs";

export interface PageHeaderProps {
  headline: string;
  description?: string;
  eyebrow?: string;
  breadcrumbs: BreadcrumbItem[];
  badge?: ReactNode;
  actions?: ReactNode;
}

export default function PageHeader({
  headline,
  description,
  eyebrow,
  breadcrumbs,
  badge,
  actions,
}: PageHeaderProps) {
  return (
    <section className="no-print border-b border-white/10 bg-canvas pt-28 pb-10 sm:pt-32 sm:pb-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} embedded />

        {(eyebrow || badge) && (
          <div className="mb-4 flex flex-wrap items-center gap-3">
            {eyebrow && (
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
                {eyebrow}
              </span>
            )}
            {badge}
          </div>
        )}

        <h1 className="max-w-4xl font-display text-4xl font-bold tracking-[-0.03em] leading-[1.05] text-ink-primary sm:text-5xl lg:text-6xl">
          {headline}
        </h1>

        {description && (
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
            {description}
          </p>
        )}

        {actions && (
          <div className="mt-6 flex flex-wrap items-center gap-3">{actions}</div>
        )}
      </div>
    </section>
  );
}
