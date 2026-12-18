import { SITE } from "@/lib/constants";

const links = [
  { label: "GitHub", href: SITE.github },
  { label: "LinkedIn", href: SITE.linkedin },
  { label: "Email", href: `mailto:${SITE.email}` },
];

export default function Footer() {
  return (
    <footer className="bg-raised">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-gutter-md px-gutter-md py-6 sm:flex-row sm:items-center md:px-page-margin md:py-8">
        <div className="flex items-center gap-gutter-sm">
          <span
            aria-hidden="true"
            className="flex size-6 shrink-0 items-center justify-center bg-on-surface font-label text-label-md text-surface-lowest"
          >
            WA
          </span>
          <span className="font-body text-body-sm text-on-surface-variant">
            © {new Date().getFullYear()} {SITE.name}. Built with Next.js &amp; TypeScript.
          </span>
        </div>

        <nav aria-label="Social links" className="flex items-center gap-gutter-lg">
          {links.map((l) => {
            const external = l.href.startsWith("http");
            return (
              <a
                key={l.label}
                href={l.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-block py-2 font-label text-label-md text-on-surface-variant transition-state hover:text-primary"
              >
                {l.label}
              </a>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
