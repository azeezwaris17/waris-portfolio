import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";

type SectionProps = {
  id?: string;
  /** Use the subtle background tint (alternating sections). */
  subtle?: boolean;
  children: ReactNode;
};

/** Shared wrapper for every page section: spacing, glow background, centred container. */
export default function Section({ id, subtle = false, children }: SectionProps) {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        position: "relative",
        overflow: "hidden",
        py: 10,
        scrollMarginTop: 96,
        ...(subtle && {
          backgroundColor: "rgb(var(--color-bg-subtle) / var(--section-alpha))",
        }),
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          pointerEvents: "none",
          position: "absolute",
          inset: 0,
          zIndex: -1,
          background:
            "radial-gradient(circle at 50% 50%, rgb(var(--color-brand) / 0.08) 0%, transparent 60%)",
        }}
      />
      <Container maxWidth={false} sx={{ maxWidth: "1232px" }}>
        {children}
      </Container>
    </Box>
  );
}
