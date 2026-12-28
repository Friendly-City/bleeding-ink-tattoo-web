/**
 * Button - reusable Obsidian Atelier pill CTA (renders <Link> when href is provided, else <button>).
 *
 * Variants:
 *   - "primary"   : vermilion crimson fill with white text (4.83:1 AA, 6.47:1 hover)
 *   - "secondary" : transparent fill with subtle crisp border
 *   - "ghost"     : minimal transparent pill
 */

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonBaseProps {
  variant?: Variant;
  size?: Size;
  surface?: "dark" | "light";
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  fullWidth?: boolean;
}

interface ButtonAsLink extends ButtonBaseProps {
  href: string;
  onClick?: never;
  type?: never;
  disabled?: never;
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

type ButtonProps = ButtonAsLink | ButtonAsButton;

const SIZE_CLASSES: Record<Size, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-3.5 text-base",
};

export default function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    surface = "dark",
    children,
    className = "",
    style,
    fullWidth = false,
  } = props;

  const variantClasses =
    variant === "primary"
      ? "bg-accent text-white border border-accent hover:bg-accent-hover hover:border-accent-hover"
      : variant === "secondary"
      ? surface === "light"
        ? "bg-transparent text-canvas border border-canvas/30 hover:bg-canvas/5"
        : "bg-transparent text-ink-primary border border-white/40 hover:bg-white/10 hover:border-white/60"
      : surface === "light"
      ? "bg-transparent text-canvas/80 border border-transparent hover:text-canvas hover:bg-canvas/5"
      : "bg-transparent text-ink-secondary border border-transparent hover:text-ink-primary hover:bg-white/5";

  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-150 active:scale-[0.98] no-underline cursor-pointer",
    SIZE_CLASSES[size],
    variantClasses,
    fullWidth ? "w-full" : "",
    props.disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (props.href) {
    return (
      <Link href={props.href} className={classes} style={style}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      className={classes}
      style={style}
    >
      {children}
    </button>
  );
}
