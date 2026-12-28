/**
 * SectionHeading - reusable Obsidian Atelier heading block for content sections.
 * Server Component.
 */

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  body?: string;
  align?: "left" | "center";
  surface?: "dark" | "light";
}

export default function SectionHeading({
  eyebrow,
  heading,
  body,
  align = "left",
  surface = "dark",
}: SectionHeadingProps) {
  const isLight = surface === "light";
  const wrapperAlign = align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl text-left";
  const eyebrowColor = isLight ? "text-accent-hover" : "text-accent-text";
  const headingColor = isLight ? "text-canvas" : "text-ink-primary";
  const bodyColor = isLight ? "text-canvas/75" : "text-ink-secondary";

  return (
    <div className={`mb-10 sm:mb-12 ${wrapperAlign}`}>
      {eyebrow && (
        <div
          className={`mb-3 text-xs font-semibold uppercase tracking-[0.16em] ${eyebrowColor}`}
        >
          {eyebrow}
        </div>
      )}
      <h2
        className={`m-0 font-display text-3xl font-bold tracking-[-0.03em] leading-[1.05] sm:text-4xl lg:text-5xl ${headingColor}`}
      >
        {heading}
      </h2>
      {body && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            align === "center" ? "mx-auto max-w-[60ch]" : "max-w-[65ch]"
          } ${bodyColor}`}
        >
          {body}
        </p>
      )}
    </div>
  );
}
