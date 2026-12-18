"use client";

import { useMemo } from "react";
import Link from "next/link";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "@/hooks/useTheme";
import ButtonLink from "@/components/ui/ButtonLink";

const nav = [
  { id: "about", label: "About", short: "About" },
  { id: "stack", label: "Tech Stack", short: "Stack" },
  { id: "projects", label: "Projects", short: "Projects" },
  { id: "experience", label: "Experience", short: "Experience" },
  { id: "credentials", label: "Education", short: "Education" },
] as const;

export default function Navbar() {
  const ids = useMemo(() => nav.map((n) => n.id), []);
  const active = useActiveSection(ids);
  const { theme, setTheme } = useTheme();

  const linkClass = (id: string) =>
    `font-label text-label-md transition-state hover:text-primary ${
      active === id ? "text-primary" : "text-on-surface-variant"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-gutter-sm px-gutter-md md:h-16 md:gap-gutter-md md:px-page-margin">
        <Link href="/" className="flex items-center gap-gutter-sm">
          <span
            aria-hidden="true"
            className="flex size-7 items-center justify-center bg-on-surface font-label text-label-md text-surface-lowest md:size-8"
          >
            WA
          </span>
          <span className="font-title text-title-md text-on-surface">Waris Azeez</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-gutter-xl md:flex">
          {nav.map((n) => (
            <Link
              key={n.id}
              href={`/#${n.id}`}
              aria-current={active === n.id ? "location" : undefined}
              className={linkClass(n.id)}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <ButtonLink href="/#contact" size="sm">
            Get in Touch
          </ButtonLink>
          <button
            type="button"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="inline-flex size-8 items-center justify-center border border-outline-variant bg-raised text-on-surface-variant transition-state hover:border-on-surface hover:text-primary md:size-9"
          >
            {theme === "dark" ? (
              <LightModeOutlinedIcon sx={{ fontSize: 18 }} />
            ) : (
              <DarkModeOutlinedIcon sx={{ fontSize: 18 }} />
            )}
          </button>
        </div>
      </div>

      {/* Quick-jump strip, mobile only */}
      <nav
        aria-label="Sections"
        className="flex items-center justify-between gap-gutter-sm overflow-x-auto border-t border-outline-variant px-gutter-md py-2 md:hidden"
      >
        {nav.map((n) => (
          <Link
            key={n.id}
            href={`/#${n.id}`}
            aria-current={active === n.id ? "location" : undefined}
            className={`shrink-0 ${linkClass(n.id)}`}
          >
            {n.short}
          </Link>
        ))}
      </nav>
    </header>
  );
}
