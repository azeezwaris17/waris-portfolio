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
      "Performed field and environment testing of mobile devices across 2G/3G/4G/5G networks to validate communication stability, interoperability, and user experience in SSA market environments.",
      "Executed end-to-end communication test cases including voice calls, VoLTE, VoWiFi, SMS/MMS, mobile data, roaming, handover, and weak-signal scenarios.",
      "Conducted real-world drive tests and field validation with multiple operators and SIM cards to identify network-related issues and regional compatibility risks.",
      "Performed GNSS and GPS validation including TTFF, satellite detection, positioning accuracy, route stability, and coexistence testing under varied environmental conditions.",
      "Carried out smoke testing, regression testing, and communication sanity checks during software releases and OTA validation cycles.",
      "Created detailed bug reports in Jira/UTP with clear reproduction steps, logs, screenshots, risk assessment, and feature classification for efficient issue tracking.",
      "Collaborated closely with R&D, modem teams, QA engineers, and network operators to reproduce, isolate, and verify communication defects.",
      "Monitored device performance indicators such as network latency, throughput, signal behavior, battery consumption, and connectivity reliability.",
      "Supported localization and carrier-specific validation to ensure stable mobile communication performance across SSA regional markets.",
      "Prepared daily test reports, risk summaries, and verification feedback to support product quality improvement and release readiness.",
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
      "Built the frontend and backend of a multi-tenant dental management platform, with Next.js, React and TypeScript on the client and NestJS, GraphQL, PostgreSQL and Prisma ORM on the server.",
      "Structured the codebase with Clean Architecture and SOLID principles so modules stayed decoupled, testable and easy to extend.",
      "Implemented JWT authentication and role-based access control (RBAC) to enforce role-specific access across clinical workflows.",
      "Delivered end-to-end modules for patient registration, appointment scheduling, triage, clinical documentation, treatment planning and patient records.",
      "Built real-time messaging and interactive 3D odontograms (Three.js); consumed the GraphQL API with TanStack Query, wrote tests with Jest and Vitest and containerised with Docker.",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Mantine UI",
      "TanStack Query",
      "Three.js",
      "NestJS",
      "GraphQL",
      "PostgreSQL",
      "Prisma",
      "Jest",
      "Vitest",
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
