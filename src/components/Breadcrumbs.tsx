/**
 * Breadcrumbs - Server Component with BreadcrumbList JSON-LD.
 *
 * Pass an array of {label, href} items; the last is current (no link).
 */

import Link from "next/link";
import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import { SITE_URL } from "@/lib/constants";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  embedded?: boolean;
}

export default function Breadcrumbs({ items, embedded = false }: BreadcrumbsProps) {
  if (items.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: `${SITE_URL}${item.href}`,
    })),
  };

  return (
    <nav
      aria-label="Breadcrumb"
      className={
        embedded
          ? "mb-5 text-xs sm:text-sm"
          : "mx-auto max-w-7xl px-5 py-4 text-xs sm:px-6 sm:text-sm lg:px-8"
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0 text-ink-secondary">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              {!isLast ? (
                <>
                  <Link
                    href={item.href}
                    className="text-ink-secondary transition-colors hover:text-ink-primary"
                  >
                    {item.label}
                  </Link>
                  <CaretRight
                    size={13}
                    weight="regular"
                    aria-hidden="true"
                    className="shrink-0 text-ink-muted"
                  />
                </>
              ) : (
                <span className="font-semibold text-accent-text" aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
