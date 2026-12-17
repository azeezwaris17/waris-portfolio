import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@mui/material/Button";
import Section from "@/components/layout/Section";
import ProjectTechStack from "@/components/projects/ProjectTechStack";
import { projects } from "@/data/projects";

type PageProps = { params: Promise<{ slug: string }> };

// Only the slugs generated below exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  const title = project.title;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title,
      description: project.description,
      url: `/projects/${project.slug}`,
      type: "article",
      images: [{ url: project.image, alt: `${project.title} preview` }],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  // Next.js 16 passes `params` as a Promise; it must be awaited.
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <main id="main">
      <Section>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="text-sm text-[rgb(var(--color-muted))] hover:text-[rgb(var(--color-brand-fg))]"
          >
            ← Back to projects
          </Link>
          <div className="flex gap-2">
            {project.url ? (
              <Button
                component="a"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                sx={{
                  bgcolor: "rgb(var(--color-brand))",
                  color: "rgb(var(--color-brand-contrast))",
                  "&:hover": { bgcolor: "rgb(var(--color-brand-2))" },
                  borderRadius: "var(--radius-md)",
                  textTransform: "none",
                  fontWeight: 700,
                }}
              >
                Live demo
              </Button>
            ) : null}
            {project.repo ? (
              <Button
                component="a"
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                sx={{
                  borderRadius: "var(--radius-md)",
                  borderColor: "rgb(var(--color-border) / 0.25)",
                  color: "rgb(var(--color-fg))",
                  textTransform: "none",
                  fontWeight: 700,
                }}
              >
                Source code
              </Button>
            ) : null}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
          <div className="rounded-2xl border border-(--card-border) bg-(--card) p-4">
            <div className="relative aspect-16/10 overflow-hidden rounded-xl bg-[rgb(var(--color-bg-subtle))]">
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 720px"
                priority
              />
            </div>
          </div>
          <div className="rounded-2xl border border-(--card-border) bg-(--card) p-6">
            {project.badge ? (
              <span className="rounded bg-[rgb(var(--color-brand)/0.10)] px-2 py-1 text-xs text-[rgb(var(--color-brand-fg))]">
                {project.badge}
              </span>
            ) : null}
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[rgb(var(--color-fg))]">
              {project.title}
            </h1>
            <p className="mt-3 text-[rgb(var(--color-muted))]">{project.description}</p>
            <h2 className="mt-8 mb-3 text-sm font-bold uppercase tracking-wide text-[rgb(var(--color-fg))]">
              Tech stack
            </h2>
            <ProjectTechStack items={project.techStack} />
          </div>
        </div>

        <nav
          aria-label="More projects"
          className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[rgb(var(--color-border)/0.10)] pt-6 text-sm"
        >
          <Link
            href={`/projects/${prev.slug}`}
            className="text-[rgb(var(--color-muted))] hover:text-[rgb(var(--color-brand-fg))]"
          >
            ← {prev.title}
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="text-[rgb(var(--color-muted))] hover:text-[rgb(var(--color-brand-fg))]"
          >
            {next.title} →
          </Link>
        </nav>
      </Section>
    </main>
  );
}
