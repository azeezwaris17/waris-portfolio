import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary";
/**
 * sm:   header call to action
 * md:   project card actions
 * lg:   standalone buttons
 * hero: hero actions (fill a 2-column grid on mobile, regular size on desktop)
 */
type Size = "sm" | "md" | "lg" | "hero";

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  /** Triggers a file download with this name. */
  download?: string;
  children: ReactNode;
  className?: string;
};

const BASE =
  "inline-flex items-center justify-center border font-label transition-state focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const VARIANT: Record<Variant, string> = {
  primary:
    "bg-primary text-on-primary border-primary hover:bg-hover-primary hover:text-on-hover-primary",
  secondary: "bg-raised text-on-surface border-on-surface hover:bg-raised-hover",
};

const SIZE: Record<Size, string> = {
  sm: "gap-gutter-sm px-3 py-1.5 text-label-md md:px-4 md:py-2",
  md: "gap-gutter-xs px-3.5 py-2 text-label-md md:gap-gutter-sm md:px-4",
  lg: "gap-gutter-sm px-6 py-3 text-label-lg",
  hero: "gap-gutter-xs px-4 py-3 text-label-md lg:gap-gutter-sm lg:px-6 lg:text-label-lg",
};

/** Class list shared by link buttons and real <button> elements. */
export function buttonClasses(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${BASE} ${VARIANT[variant]} ${SIZE[size]} ${extra}`.trim();
}

/** Anchor styled as a button. Internal paths use next/link, everything else a plain <a>. */
export default function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  download,
  children,
  className = "",
}: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);

  if (href.startsWith("/") && !download) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={classes}
      download={download}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
