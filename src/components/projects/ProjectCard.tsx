import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/project";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import Card from "@/components/ui/Card";
import Button from "@mui/material/Button";

export default function ProjectCard({ project }: { project: Project }) {
  const tags = project.techStack.slice(0, 4);

  return (
    <Card
      component="article"
      sx={{
        borderRadius: "var(--radius-lg)",
        p: 0,
        minHeight: 520,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        maxWidth: "100%",
        transitionDuration: "var(--duration-normal)",
        transitionTimingFunction: "var(--ease-standard)",
        overflow: "hidden",
        "&:hover": { borderColor: "rgb(var(--color-brand) / 0.50)" },
      }}
      className="group"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="flex flex-1 flex-col"
        aria-label={`${project.title}: view project details`}
      >
        <figure className="relative aspect-video bg-[rgb(var(--color-bg-subtle))]">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px"
          />
        </figure>
        <header className="flex flex-1 flex-col p-8">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-xl font-bold text-[rgb(var(--color-fg))]">{project.title}</h3>
            {project.badge ? (
              <span className="rounded bg-[rgb(var(--color-brand)/0.10)] px-2 py-1 text-xs text-[rgb(var(--color-brand-fg))]">
                {project.badge}
              </span>
            ) : null}
          </div>
          <p className="clamp-3 mt-4 text-sm leading-relaxed text-[rgb(var(--color-muted))]">
            {project.description}
          </p>
          <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Tech tags">
            {tags.map((t) => (
              <li key={t}>
                <span
                  className="rounded px-2 py-1 text-[10px] font-bold"
                  style={{
                    background: "rgb(var(--color-tag-bg) / var(--tag-alpha))",
                    color: "rgb(var(--color-tag-fg))",
                  }}
                >
                  {t.toUpperCase()}
                </span>
              </li>
            ))}
          </ul>
        </header>
      </Link>

      {project.url || project.repo ? (
        <footer className="px-8 pb-8">
          <nav className="flex gap-4" aria-label={`${project.title} links`}>
            {project.url ? (
              <Button
                component="a"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                size="small"
                startIcon={<VisibilityRoundedIcon sx={{ fontSize: 18 }} />}
                sx={{
                  flex: 1,
                  bgcolor: "rgb(var(--color-brand))",
                  color: "rgb(var(--color-brand-contrast))",
                  "&:hover": { bgcolor: "rgb(var(--color-brand) / 0.9)" },
                  fontSize: 13,
                  fontWeight: 700,
                  py: 1.1,
                }}
              >
                Demo
              </Button>
            ) : null}
            {project.repo ? (
              <Button
                component="a"
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                size="small"
                startIcon={<CodeRoundedIcon sx={{ fontSize: 18 }} />}
                sx={{
                  flex: 1,
                  bgcolor: "rgb(var(--color-bg-subtle))",
                  borderColor: "rgb(var(--color-border) / var(--border-alpha))",
                  color: "rgb(var(--color-fg))",
                  fontSize: 13,
                  fontWeight: 700,
                  py: 1.1,
                  "&:hover": { bgcolor: "rgb(var(--color-bg-subtle))" },
                }}
              >
                Repo
              </Button>
            ) : null}
          </nav>
        </footer>
      ) : null}
    </Card>
  );
}
