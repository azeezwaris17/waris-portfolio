import Typography from "@mui/material/Typography";
import WorkRoundedIcon from "@mui/icons-material/WorkRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import FactCheckRoundedIcon from "@mui/icons-material/FactCheckRounded";
import Box from "@mui/material/Box";
import Section from "@/components/layout/Section";
import Card from "@/components/ui/Card";
import { experience } from "@/data/experience";
import type { Experience } from "@/types/experience";

function iconFor(item: Experience) {
  if (/quality|qa|test/i.test(item.title)) return <FactCheckRoundedIcon sx={{ fontSize: 18 }} />;
  if (/developer|engineer/i.test(item.title)) return <CodeRoundedIcon sx={{ fontSize: 18 }} />;
  return <WorkRoundedIcon sx={{ fontSize: 18 }} />;
}

export default function JourneySection() {
  return (
    <Section id="experience">
      <Box sx={{ maxWidth: 780 }}>
        <Typography
          component="h2"
          sx={{
            fontFamily: "var(--font-heading)",
            fontWeight: 900,
            fontSize: { xs: 32, md: 36 },
            letterSpacing: -0.4,
            color: "rgb(var(--color-fg))",
          }}
        >
          Professional Journey
        </Typography>
        <Typography
          sx={{ mt: 1.5, fontSize: 16, color: "rgb(var(--color-muted))", maxWidth: 640 }}
        >
          Roles where I built production software and applied quality management
          to keep it reliable.
        </Typography>
      </Box>

      <Box
        component="ol"
        sx={{ mt: 6, p: 0, listStyle: "none", maxWidth: 920 }}
        className="relative space-y-10 pl-12 before:absolute before:left-5 before:top-0 before:h-full before:w-0.5 before:bg-linear-to-b before:from-transparent before:via-[rgb(51_65_85)] before:to-transparent"
      >
        {experience.map((item) => (
          <li key={item.title + item.company} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-12 top-4 flex size-10 items-center justify-center rounded-full border border-[rgb(51_65_85)] bg-[rgb(var(--color-bg))] text-[rgb(var(--color-brand-fg))] shadow"
            >
              {iconFor(item)}
            </span>
            <Card component="article" className="w-full" sx={{ p: 3, borderRadius: 16 }}>
              <header className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-bold text-[rgb(var(--color-fg))]">{item.title}</h3>
                <span className="text-xs font-bold text-[rgb(var(--color-muted))]">
                  {item.start} – {item.end}
                </span>
              </header>
              <p className="mb-3 text-sm font-bold text-[rgb(var(--color-brand-fg))]">
                {item.company}
              </p>
              <p className="text-sm leading-relaxed text-[rgb(var(--color-muted))]">
                {item.summary}
              </p>
              {item.highlights?.length ? (
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[rgb(var(--color-muted))]">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-[rgb(var(--color-brand))]"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {item.tech?.length ? (
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                  {item.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-[rgb(var(--color-border)/0.12)] bg-[rgb(var(--color-brand)/0.08)] px-2.5 py-1 text-[11px] font-semibold text-[rgb(var(--color-fg))]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              ) : null}
            </Card>
          </li>
        ))}
      </Box>
    </Section>
  );
}
