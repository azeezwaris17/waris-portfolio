import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Image from "next/image";
import Card from "@/components/ui/Card";
import Section from "@/components/layout/Section";
import { projects } from "@/data/projects";

const liveDemos = projects.filter((p) => p.url).length;

export default function AboutSection() {
  return (
    <Section id="about" subtle>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 6,
          alignItems: "center",
        }}
      >
        <figure className="group relative">
          <span
            aria-hidden="true"
            className="absolute -inset-2 rotate-3 rounded-2xl bg-[rgb(var(--color-brand))] transition-transform group-hover:rotate-0"
          />
          <span className="relative block aspect-square overflow-hidden rounded-2xl border-4 border-[rgb(var(--color-fg))] bg-[rgb(var(--color-bg-subtle))]">
            <Image
              src="/images/profile/waris.jpg"
              alt="Portrait of Waris Azeez"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 520px"
            />
          </span>
        </figure>

        <article className="space-y-8">
          <header>
            <h2 className="border-l-4 border-[rgb(var(--color-brand))] pl-4 text-3xl font-bold uppercase tracking-tighter text-[rgb(var(--color-fg))]">
              About Me
            </h2>
          </header>

          <Box
            sx={{
              display: "grid",
              gap: 2.5,
              fontSize: 18,
              lineHeight: 1.8,
              color: "rgb(var(--color-muted))",
              "& p": { m: 0 },
            }}
          >
            <Typography component="p" sx={{ font: "inherit" }}>
              I&apos;m a Full-Stack Developer with over a year of professional
              experience building web applications across the stack, from React
              and Next.js interfaces to NestJS and Express APIs backed by
              PostgreSQL and MongoDB.
            </Typography>
            <Typography component="p" sx={{ font: "inherit" }}>
              At D3NTIQ I built both the frontend and backend of a multi-tenant
              dental management platform, including role-based access, real-time
              messaging and interactive 3D odontograms. I care about clean,
              maintainable code: Clean Architecture, SOLID principles and
              automated tests with Jest and Vitest.
            </Typography>
            <Typography component="p" sx={{ font: "inherit" }}>
              Most recently I worked as a Quality Management Specialist at
              Transsion, executing test plans, running regression testing and
              managing defects in Jira. That discipline carries straight into how
              I build and review software.
            </Typography>
            <Typography component="p" sx={{ font: "inherit" }}>
              I have a background in Life Sciences (B.Sc. Zoology, University of
              Ibadan) and a strong interest in bioinformatics, cybersecurity and
              data analysis. I&apos;m always looking for ways to grow as an
              engineer and build products that deliver meaningful impact.
            </Typography>
          </Box>

          <dl className="grid grid-cols-3 gap-6">
            <Stat value="1+" label="Years Experience" />
            <Stat value={String(projects.length)} label="Projects" />
            <Stat value={String(liveDemos)} label="Live Demos" />
          </dl>
        </article>
      </Box>
    </Section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <Card component="div" sx={{ p: 3, textAlign: "center", borderRadius: "var(--radius-lg)" }}>
      <div className="flex flex-col-reverse">
        <dd className="mb-1 text-3xl font-black text-[rgb(var(--color-brand-fg))]">{value}</dd>
        <dt className="text-xs font-bold uppercase tracking-widest text-[rgb(var(--color-muted))]">
          {label}
        </dt>
      </div>
    </Card>
  );
}
