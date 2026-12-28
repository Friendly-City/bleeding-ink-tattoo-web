/**
 * TocList - pure Server Component table of contents list.
 * Hover/focus styling lives in globals.css (.toc-link).
 */

import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

interface TocLink {
  href: string;
  number: string;
  label: string;
}

export default function TocList({
  links,
  columns = 3,
}: {
  links: TocLink[];
  columns?: 1 | 3;
}) {
  const gridCols =
    columns === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <ol className={`m-0 grid list-none gap-2 p-0 ${gridCols}`}>
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} className="toc-link">
            <span className="flex min-w-0 items-center gap-2.5">
              <span className="shrink-0 font-mono text-xs text-accent-text">
                {link.number}
              </span>
              <span className="truncate font-medium">{link.label}</span>
            </span>
            <ArrowRight
              size={14}
              weight="regular"
              aria-hidden="true"
              className="shrink-0 text-ink-muted"
            />
          </a>
        </li>
      ))}
    </ol>
  );
}
