import ArrowDownwardOutlinedIcon from "@mui/icons-material/ArrowDownwardOutlined";
import ButtonLink from "@/components/ui/ButtonLink";
import DownloadCvMenu from "@/components/ui/DownloadCvMenu";
import { projects } from "@/data/projects";

// Keep in sync with the full-stack CV summary.
const YEARS_OF_EXPERIENCE = "3";
const CORE_STACK = ["TypeScript", "Next.js", "NestJS", "QA"];

const stats = [
  { value: YEARS_OF_EXPERIENCE, label: "Years Exp.", accent: true },
  { value: String(projects.length), label: "Projects", accent: false },
  { value: String(projects.filter((p) => p.url).length), label: "Live Demos", accent: false },
];

/*
 * Left column: availability chip, name, role and description.
 * Right column: stats card, with the two action buttons under it.
 */
export default function HeroSection() {
  return (
    <section className="border-b border-outline-variant">
      <div className="mx-auto max-w-[1200px] px-gutter-md py-8 md:px-page-margin md:py-12 lg:py-section">
        <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12 lg:items-start lg:gap-x-gutter-xl">
          <div className="flex flex-col gap-gutter-lg lg:col-span-7">
            <div>
              <span className="inline-flex items-center gap-gutter-sm border border-secondary bg-raised px-2.5 py-1 font-label text-label-md uppercase text-secondary md:px-3">
                <span aria-hidden="true" className="inline-block size-2 bg-secondary" />
                Available for new opportunities
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm md:gap-[20px]">
              <h1 className="font-display text-display-xl-mobile text-balance text-on-surface md:text-display-xl">
                Waris Azeez
              </h1>
              <p className="font-headline text-title-lg text-balance text-primary md:text-headline-md">
                Full-Stack Developer &amp; Quality Management Specialist
              </p>
            </div>

            <p className="max-w-prose text-pretty font-body text-body-md text-on-surface-variant md:text-body-lg">
              Full-Stack Developer with {YEARS_OF_EXPERIENCE} years of experience building
              responsive, data-driven web applications with React, Next.js, and TypeScript,
              backed by NestJS, PostgreSQL, and MongoDB—paired with hands-on quality
              management at Transsion.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-lg lg:col-span-5 lg:self-center">
            <div className="border border-outline bg-raised">
              <dl className="grid grid-cols-3 divide-x divide-outline-variant">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="flex flex-col-reverse gap-gutter-xs p-3 md:p-gutter-md"
                  >
                    <dt className="font-label text-label-md uppercase text-on-surface-variant">
                      {s.label}
                    </dt>
                    <dd
                      className={`font-headline text-headline-md tabular-nums md:text-headline-lg ${
                        s.accent ? "text-primary" : "text-on-surface"
                      }`}
                    >
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap items-center justify-between gap-x-gutter-md gap-y-gutter-xs border-t border-outline-variant bg-surface-low px-3 py-3 md:px-gutter-md">
                <span className="font-label text-label-md uppercase text-on-surface-variant">
                  Core Stack
                </span>
                <span className="font-label text-label-md text-on-surface">
                  {CORE_STACK.join(" · ")}
                </span>
              </div>
            </div>

            {/* Two equal columns: the buttons plus the gap add up to the stats card width. */}
            <div className="grid grid-cols-2 gap-gutter-sm md:gap-gutter-md">
              <ButtonLink href="/#projects" size="hero" className="w-full">
                View Projects
                <ArrowDownwardOutlinedIcon aria-hidden="true" sx={{ fontSize: "1.125em" }} />
              </ButtonLink>
              <DownloadCvMenu />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
