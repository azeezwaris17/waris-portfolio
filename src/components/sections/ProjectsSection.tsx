import Image from "next/image";
import Link from "next/link";
import ArrowOutwardOutlinedIcon from "@mui/icons-material/ArrowOutwardOutlined";
import PageSection from "@/components/layout/PageSection";
import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import { projects } from "@/data/projects";
import type { Project } from "@/types/project";

const VISIBLE_TAGS = 4;
const ARROW = <ArrowOutwardOutlinedIcon aria-hidden="true" sx={{ fontSize: 16 }} />;
const pad = (n: number) => String(n).padStart(2, "0");

/*
 * Layout rule: the first project spans the full row and the rest sit two per row.
 * When that leaves one project alone on the last row (an even number of projects
 * overall), it also spans the full row.
 */
const [first, ...rest] = projects;
const lastIsWide = rest.length % 2 === 1;
const pairs = lastIsWide ? rest.slice(0, -1) : rest;
const last = lastIsWide ? rest[rest.length - 1] : undefined;
const numberOf = (p: Project) => projects.indexOf(p) + 1;

function ProjectNumber({ n }: { n: number }) {
  return (
    <span className="flex items-baseline gap-gutter-sm" aria-label={`Project ${n} of ${projects.length}`}>
      <span
        aria-hidden="true"
        className="font-display text-[20px] leading-none tracking-tight text-primary tabular-nums md:text-[24px]"
      >
        {pad(n)}
      </span>
      <span aria-hidden="true" className="font-label text-label-md text-on-surface-variant">
        / {pad(projects.length)}
      </span>
    </span>
  );
}

function Technologies({ project }: { project: Project }) {
  return (
    <ul
      className="flex flex-wrap gap-gutter-xs pt-1 md:gap-gutter-sm"
      aria-label={`${project.title} technologies`}
    >
      {project.techStack.slice(0, VISIBLE_TAGS).map((t) => (
        <li key={t}>
          <Tag variant="outline">{t}</Tag>
        </li>
      ))}
    </ul>
  );
}

function ProjectActions({ project }: { project: Project }) {
  return (
    <nav
      aria-label={`${project.title} links`}
      className="flex flex-wrap items-center gap-gutter-sm md:gap-gutter-md"
    >
      {project.url ? (
        <ButtonLink href={project.url}>
          Live Demo
          {ARROW}
        </ButtonLink>
      ) : null}
      {project.repo ? (
        <ButtonLink href={project.repo} variant="secondary">
          Repository
          {project.url ? null : ARROW}
        </ButtonLink>
      ) : null}
    </nav>
  );
}

function badgeColor(badge: string) {
  return badge === "Security" ? "border-secondary text-secondary" : "border-primary text-primary";
}

/** One project card. `wide` cards span the full row and place the image beside the text. */
function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const hasActions = Boolean(project.url || project.repo);
  const href = `/projects/${project.slug}`;

  return (
    <article
      className={`h-full border border-outline-variant bg-surface ${
        wide ? "grid grid-cols-1 lg:grid-cols-12" : "flex flex-col justify-between"
      }`}
    >
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className={`relative block aspect-video overflow-hidden border-b border-outline-variant bg-media ${
          wide ? "lg:col-span-6 lg:aspect-auto lg:border-b-0 lg:border-r" : ""
        }`}
      >
        <Image
          src={project.image}
          alt=""
          fill
          className="object-cover object-top"
          sizes={wide ? "(max-width: 1024px) 100vw, 590px" : "(max-width: 768px) 100vw, 590px"}
        />
      </Link>

      <div className={`flex flex-col justify-between ${wide ? "lg:col-span-6" : "flex-1"}`}>
        <div className="flex flex-col gap-gutter-sm p-gutter-md pb-gutter-sm md:gap-gutter-md md:p-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <ProjectNumber n={numberOf(project)} />
            <span aria-hidden="true" className="h-px flex-1 bg-outline-variant" />
            {project.badge ? (
              <span
                className={`shrink-0 border px-2 py-0.5 font-label text-label-md uppercase ${badgeColor(project.badge)}`}
              >
                {project.badge}
              </span>
            ) : null}
          </div>
          <h3 className="font-headline text-headline-md text-on-surface">
            <Link href={href} className="transition-state hover:text-primary">
              {project.title}
            </Link>
          </h3>
          <p className="text-pretty font-body text-body-sm text-on-surface-variant md:text-body-md">
            {project.description}
          </p>
          <Technologies project={project} />
        </div>
        {hasActions ? (
          <footer className="mx-gutter-md mb-gutter-md mt-1 border-t border-outline-variant pt-3 md:mx-gutter-lg md:mb-gutter-lg md:pt-4">
            <ProjectActions project={project} />
          </footer>
        ) : null}
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  return (
    <PageSection id="projects" tone="raised">
      <SectionHeading
        eyebrow="03 / Featured Projects"
        title="Selected Systems & Products"
        className="mb-6 md:mb-10"
      />
      <div className="flex flex-col gap-gutter-lg">
        {first ? <ProjectCard project={first} wide /> : null}
        {pairs.length > 0 ? (
          <ul className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2">
            {pairs.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        ) : null}
        {last ? <ProjectCard project={last} wide /> : null}
      </div>
    </PageSection>
  );
}
