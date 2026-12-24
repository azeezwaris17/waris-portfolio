import type { TechCategory } from "@/types/tech";

// Keep in sync with the technical skills in the CV (full-stack version).
export const techStack: TechCategory[] = [
  {
    key: "frontend",
    title: "Frontend",
    items: [
      "React",
      "Next.js (SSR, SSG)",
      "TypeScript",
      "Tailwind CSS",
      "Material UI, Mantine UI",
      "Redux Toolkit, Zustand",
      "TanStack Query, Apollo Client",
      "React Hook Form, Zod",
      "Three.js",
      "Chart.js, Recharts",
      "Responsive Design",
    ],
  },
  {
    key: "backend",
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "GraphQL, REST APIs",
      "JWT Auth & RBAC",
      "Rate Limiting, Helmet",
      "Centralised Error Handling",
      "Layered Architecture, SOLID",
      "Multi-Tenant Systems",
      "OpenAPI / Swagger",
    ],
  },
  {
    key: "database",
    title: "Database",
    items: [
      "PostgreSQL, Prisma",
      "MongoDB, Mongoose",
      "Schema Design & Indexing",
      "Transactions",
      "Aggregation Pipelines",
    ],
  },
  {
    key: "devops",
    title: "DevOps & Deployment",
    items: [
      "Git & GitHub",
      "Docker (multi-stage builds)",
      "Vercel, Render",
      "Linux/WSL",
    ],
  },
  {
    key: "qa",
    title: "Testing & QA",
    items: [
      "Jest, Supertest, Vitest",
      "Regression Testing",
      "Release Testing",
      "Test Plans & Test Cases",
      "Defect Lifecycle Management",
      "Jira, UTP",
      "Postman",
    ],
  },
  {
    key: "data",
    title: "Data",
    items: [
      "Python",
      "Pandas / NumPy",
      "Bioinformatics Tools",
      "Data Visualization",
    ],
  },
];
