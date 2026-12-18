import type { ReactNode } from "react";

type TagProps = {
  /**
   * chip:    filled, used for tech-stack and experience tags.
   * outline: uppercase, used for project technologies.
   */
  variant?: "chip" | "outline";
  children: ReactNode;
};

const VARIANT = {
  chip: "px-2 py-0.5 bg-chip text-on-surface border border-outline-variant md:px-2.5 md:py-1",
  outline: "px-2 py-0.5 border border-outline-variant text-on-surface uppercase",
} as const;

export default function Tag({ variant = "chip", children }: TagProps) {
  return <span className={`font-label text-label-md ${VARIANT[variant]}`}>{children}</span>;
}
