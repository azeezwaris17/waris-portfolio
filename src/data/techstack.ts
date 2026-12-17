import type { TechCategory } from "@/types/tech";

export const techStack: TechCategory[] = [
  {
    key: "frontend",
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Material UI, Mantine UI",
      "Redux Toolkit, Zustand",
      "TanStack Query",
      "Three.js",
      "Chart.js, Recharts",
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
    ],
  },
  {
    key: "devops",
    title: "DevOps & Deployment",
    items: [
      "Git & GitHub",
      "CI/CD (GitHub Actions)",
      "Docker",
      "Vercel, AWS, DigitalOcean",
    ],
  },
  {
    key: "qa",
    title: "Testing & QA",
    items: [
      "Test Plans & Test Cases",
      "Regression Testing",
      "Defect Management (Jira)",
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
