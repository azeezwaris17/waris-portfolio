import type { Experience } from "@/types/experience";
// Keep in sync with the CV (full-stack version).
export const experience: Experience[] = [
  {
    title: "Quality Management (QM) Specialist",
    company: "Transsion Holdings",
    start: "May 2026",
    end: "Dec 2026",
    summary:
      "Software release and field validation of mobile devices in the SSA Regional Testing Department, Nigeria.",
    highlights: [
      "Validated mobile device software releases and OTA updates through smoke, functional and regression test cycles before regional rollout.",
      "Reproduced and isolated defects from device logs and test results, then documented them in Jira and UTP with exact reproduction steps, logs, screenshots and severity so R&D engineers could fix them.",
      "Worked with R&D, modem, QA and network operator teams to verify fixes and run regression checks so resolved defects did not return in later builds.",
      "Tested stability, latency, battery use and connectivity in real conditions such as weak signal, network handover and roaming.",
      "Prepared daily test reports and risk summaries used in release-readiness decisions.",
    ],
    tech: ["Regression Testing", "Release Testing", "Jira", "UTP"],
  },
  {
    title: "Full-Stack Developer",
    company: "D3NTIQ",
    start: "Nov 2025",
    end: "Apr 2026",
    summary:
      "Multi-tenant dental management platform, built across the frontend and backend.",
    highlights: [
      "Worked across the frontend and backend of a multi-tenant dental management platform, with Next.js, React and TypeScript on the client and NestJS, GraphQL, PostgreSQL and Prisma ORM on the server.",
      "Separated patient, provider, staff and admin access with JWT authentication, OTP verification and role-based access control, enforced in the API and again in Next.js middleware that redirects each role away from routes it should not see.",
      "Delivered modules for patient registration, appointment scheduling, triage, clinical documentation, treatment planning and patient records, each split into domain, infrastructure and presentation layers so features could change independently.",
      "Built real-time messaging, notifications and an interactive 3D odontogram, loading the Three.js model client-side only with a dynamic import so pages that don't use it skip the 3D bundle; fetched and cached GraphQL data with Apollo Client and TanStack Query.",
      "Containerised the app with a multi-stage Docker build (standalone Next.js output, non-root user, health check) alongside the Vercel deployment, and wrote tests with Jest and Vitest.",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Mantine UI",
      "Apollo Client",
      "TanStack Query",
      "Three.js",
      "NestJS",
      "GraphQL",
      "PostgreSQL",
      "Prisma",
      "Docker",
      "Jest",
      "Vitest",
    ],
  },
  {
    title: "Frontend Developer",
    company: "Predict Galore",
    start: "Feb 2025",
    end: "Aug 2025",
    summary: "Sports prediction platform: admin backoffice and user-facing site.",
    highlights: [
      "Built the admin backoffice and the user-facing prediction site for a sports prediction platform with Next.js, React, TypeScript and Material UI.",
      "Built multi-step prediction and role-based user management forms (admin, editor, viewer) validated with React Hook Form and Zod.",
      "Integrated the platform's REST APIs with TanStack Query, kept client state in Zustand, and lazy-loaded dashboard analytics and Recharts charts with dynamic imports.",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Material UI",
      "TanStack Query",
      "Zustand",
      "React Hook Form",
      "Zod",
      "Recharts",
    ],
  },
];
