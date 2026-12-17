import Typography from "@mui/material/Typography";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import DnsRoundedIcon from "@mui/icons-material/DnsRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import CloudRoundedIcon from "@mui/icons-material/CloudRounded";
import ScienceRoundedIcon from "@mui/icons-material/ScienceRounded";
import FactCheckRoundedIcon from "@mui/icons-material/FactCheckRounded";
import Box from "@mui/material/Box";
import Section from "@/components/layout/Section";
import Card from "@/components/ui/Card";
import { techStack } from "@/data/techstack";
import type { TechCategoryKey } from "@/types/tech";

const ICONS: Record<TechCategoryKey, React.ReactNode> = {
  frontend: <CodeRoundedIcon fontSize="small" />,
  backend: <DnsRoundedIcon fontSize="small" />,
  database: <StorageRoundedIcon fontSize="small" />,
  devops: <CloudRoundedIcon fontSize="small" />,
  qa: <FactCheckRoundedIcon fontSize="small" />,
  data: <ScienceRoundedIcon fontSize="small" />,
};

const ACCENTS: Record<TechCategoryKey, string> = {
  frontend: "rgb(59 130 246 / 0.85)",
  backend: "rgb(16 185 129 / 0.85)",
  database: "rgb(168 85 247 / 0.85)",
  devops: "rgb(249 115 22 / 0.85)",
  qa: "rgb(236 72 153 / 0.85)",
  data: "rgb(var(--color-brand) / 0.85)",
};

export default function TechStackSection() {
  return (
    <Section id="tech">
      <Box>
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
          Tech Stack
        </Typography>
        <Typography
          sx={{ mt: 1.5, fontSize: 16, color: "rgb(var(--color-muted))", maxWidth: 640 }}
        >
          Building modern, performant and well-tested applications across the full
          development lifecycle.
        </Typography>
      </Box>

      <Box
        component="ul"
        sx={{
          mt: 6,
          listStyle: "none",
          p: 0,
          mb: 0,
          display: "grid",
          gap: 3,
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
          },
        }}
      >
        {techStack.map((c) => (
          <Box component="li" key={c.key}>
            <Card
              component="article"
              sx={{
                p: 2.5,
                height: "100%",
                borderRadius: "var(--radius-md)",
                borderTop: `4px solid ${ACCENTS[c.key]}`,
                transitionDuration: "var(--duration-normal)",
                transitionTimingFunction: "var(--ease-standard)",
                "&:hover": { transform: "translateY(-2px)" },
              }}
            >
              <header className="flex items-center gap-2">
                <span aria-hidden="true" className="text-[rgb(var(--color-fg))]">
                  {ICONS[c.key]}
                </span>
                <h3 className="text-sm font-bold text-[rgb(var(--color-fg))]">{c.title}</h3>
              </header>
              <ul className="mt-3 space-y-2 text-sm text-[rgb(var(--color-muted))]">
                {c.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Card>
          </Box>
        ))}
      </Box>
    </Section>
  );
}
