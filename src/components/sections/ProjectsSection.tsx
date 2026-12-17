import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import ProjectGrid from "@/components/projects/ProjectGrid";
import Section from "@/components/layout/Section";
import { projects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <Section id="projects">
      <Box sx={{ mb: 6 }}>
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
          Featured Projects
        </Typography>
        <Typography sx={{ mt: 1.5, fontSize: 16, color: "rgb(var(--color-muted))" }}>
          Real-world applications built to solve complex problems.
        </Typography>
      </Box>
      <ProjectGrid items={projects} />
    </Section>
  );
}
