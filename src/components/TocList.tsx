/**
 * TocList — pure Server Component table of contents list.
 * Hover/focus styling lives in globals.css (.toc-link).
 */

interface TocLink {
  href: string;
  number: string;
  label: string;
}

export default function TocList({ links }: { links: TocLink[] }) {
  return (
    <ol
      style={{
        margin: 0,
        padding: 0,
        listStyle: "none",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 8,
      }}
    >
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} className="toc-link">
            <span style={{ opacity: 0.65, marginRight: 8 }}>{link.number}</span>
            {link.label}
          </a>
        </li>
      ))}
    </ol>
  );
}
