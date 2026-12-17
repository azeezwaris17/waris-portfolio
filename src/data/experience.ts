import type { Experience } from "@/types/experience";

// Keep in sync with the CV (full-stack version).
export const experience: Experience[] = [
  {
    title: "Quality Management (QM) Specialist",
    company: "Transsion Holdings",
    start: "May 2026",
    end: "Dec 2026",
    summary:
      "Field testing and mobile device communication testing in the SSA Regional Testing Department, Nigeria.",
    highlights: [
      "Executed test plans and test cases across the full device release cycle: first-version, MR, MP and updated-MP builds.",
      "Field-tested cellular connectivity, voice calls, mobile data and network registration on TECNO, Infinix and itel devices under varied real-world network conditions.",
      "Ran regression testing and re-tested fixed defects to confirm resolution and catch regressions before release.",
      "Logged and tracked defects through their full lifecycle with clear reproduction steps, using Jira, UTP and audit tools.",
    ],
    tech: ["Test Plans", "Regression Testing", "Jira", "UTP"],
  },
  {
    title: "Full-Stack Developer",
    company: "D3NTIQ",
    start: "Nov 2025",
    end: "Apr 2026",
    summary:
      "Multi-tenant dental management platform, built across the frontend and backend.",
    highlights: [
      "Built the frontend and backend, with Next.js, React and TypeScript on the client and NestJS, GraphQL, PostgreSQL and Prisma ORM on the server.",
      "Structured the codebase with Clean Architecture and SOLID principles so modules stayed decoupled, testable and easy to extend.",
      "Implemented JWT authentication and role-based access control (RBAC) to enforce role-specific access across clinical workflows.",
      "Delivered end-to-end modules for patient registration, appointment scheduling, triage, clinical documentation, treatment planning and patient records.",
      "Built real-time messaging and interactive 3D odontograms (Three.js); consumed the GraphQL API with TanStack Query, wrote tests with Jest and Vitest and containerised with Docker.",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "NestJS",
      "GraphQL",
      "PostgreSQL",
      "Prisma",
      "Three.js",
    ],
  },
  {
    title: "Frontend Developer",
    company: "Predict Galore",
    start: "Feb 2025",
    end: "Aug 2025",
    summary: "Sports prediction administration platform.",
    highlights: [
      "Developed responsive, data-driven interfaces for an administrative sports prediction platform using Next.js, React and TypeScript.",
      "Built reusable dashboard components for managing sports categories, fixtures, predictions and admin workflows.",
      "Implemented Redux Toolkit for predictable, centralised state management across dashboard views.",
    ],
    tech: ["Next.js", "React", "TypeScript", "Redux Toolkit", "Material UI"],
  },
];
