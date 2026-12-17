import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { SITE } from "@/lib/constants";

const links = [
  { label: "GitHub", href: SITE.github },
  { label: "LinkedIn", href: SITE.linkedin },
  { label: "Email", href: `mailto:${SITE.email}` },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        position: "relative",
        overflow: "hidden",
        py: 8,
        borderTop: "1px solid rgb(var(--color-border) / 0.10)",
        backgroundColor: "rgb(var(--color-bg-subtle) / var(--section-alpha))",
        color: "rgb(var(--color-muted))",
      }}
    >
      <Container maxWidth={false} sx={{ maxWidth: "1232px" }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems={{ xs: "flex-start", sm: "center" }}
          justifyContent="space-between"
          spacing={{ xs: 3, sm: 3 }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <Box
              aria-hidden="true"
              sx={{
                borderRadius: "var(--radius-md)",
                bgcolor: "rgb(var(--color-brand) / 0.20)",
                px: 1,
                py: 0.5,
              }}
            >
              <Typography sx={{ fontSize: 12, fontWeight: 800, color: "rgb(var(--color-brand-fg))" }}>
                {"</>"}
              </Typography>
            </Box>
            <Typography sx={{ fontWeight: 800, color: "rgb(var(--color-fg))" }}>
              {SITE.shortName}
            </Typography>
          </Stack>

          <Typography sx={{ fontSize: 14 }}>
            © {new Date().getFullYear()} {SITE.name}. Built with Next.js and TypeScript.
          </Typography>

          <Stack component="nav" aria-label="Social links" direction="row" spacing={{ xs: 2, md: 3 }}>
            {links.map((l) => {
              const external = l.href.startsWith("http");
              return (
                <Link
                  key={l.label}
                  href={l.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  underline="hover"
                  sx={{ fontWeight: 700, color: "inherit", fontSize: 14 }}
                >
                  {l.label}
                </Link>
              );
            })}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
