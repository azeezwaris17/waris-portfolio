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
      "Reproduced and isolated defects, then documented them in Jira and UTP with exact reproduction steps, logs, screenshots and severity so R&D engineers could reproduce and fix them.",
      "Worked with R&D, modem, QA and network operator teams to verify fixes and confirm that resolved defects did not return in later builds.",
      "Tested user experience and reliability in real conditions such as weak signal, network handover and roaming, reporting stability, latency and battery issues that users would notice.",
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
      "Implemented JWT authentication with OTP verification and role-based access control, separating patient, provider, staff and admin access at both the API and the UI route level.",
      "Delivered modules for patient registration, appointment scheduling, triage, clinical documentation, treatment planning and patient records, each organised into domain, infrastructure and presentation layers.",
      "Built real-time messaging, notifications and interactive 3D odontograms (Three.js, React Three Fiber), and fetched and cached GraphQL data with Apollo Client and TanStack Query.",
      "Wrote tests with Jest and Vitest and containerised the application with Docker.",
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
      "Built the admin backoffice and the user-facing prediction site for a sports prediction platform with Next.js, React and TypeScript.",
      "Created reusable dashboard components and views for scheduling, managing and publishing predictions across sports categories and fixtures.",
      "Used Redux Toolkit for centralised, predictable state across dashboard views and role-based admin controls, and presented prediction data with Recharts.",
    ],
    tech: ["Next.js", "React", "TypeScript", "Redux Toolkit", "Material UI", "Recharts"],
  },
];
