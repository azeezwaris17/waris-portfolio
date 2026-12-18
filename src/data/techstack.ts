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
      "TanStack Query",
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
      "Socket.io",
      "BullMQ",
      "Clean Architecture, SOLID",
      "Domain-Driven Design",
      "Multi-Tenant Systems",
    ],
  },
  {
    key: "database",
    title: "Database",
    items: [
      "PostgreSQL, Prisma",
      "MongoDB, Mongoose",
      "Redis",
      "Supabase",
      "Relational Schema Design",
      "Query Optimisation",
    ],
  },
  {
    key: "devops",
    title: "DevOps & Deployment",
    items: [
      "Git & GitHub",
      "CI/CD (GitHub Actions)",
      "Docker",
      "AWS (EC2, S3)",
      "Vercel, DigitalOcean",
      "Linux/WSL",
    ],
  },
  {
    key: "qa",
    title: "Testing & QA",
    items: [
      "Test Plans & Test Cases",
      "Regression Testing",
      "Release Testing",
      "Defect Lifecycle Management",
      "Jira, UTP",
      "Jest, Vitest",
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
