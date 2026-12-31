import type { Project } from "@/types/project";

// Images in /public/images/projects are screenshots of the live demos, except
// for ClinicQueue (API only) and RentARide (not deployed), which use a title card.
export const projects: Project[] = [
  {
    slug: "d3ntiq",
    title: "D3NTIQ",
    description:
      "Dental practice management platform with patient, provider and admin dashboards, appointment booking, a five-step symptom assessment on an interactive dental map, Stripe-confirmed appointments and a tested CI/CD pipeline to DigitalOcean.",
    image: "/images/projects/d3ntiq.jpg",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "NestJS",
      "GraphQL",
      "Prisma",
      "PostgreSQL",
      "Stripe",
      "Docker",
      "GitHub Actions",
      "Jest",
      "Playwright",
    ],
    badge: "SaaS",
    url: "https://d3ntiq-web-app-71m2.vercel.app/",
    repo: "https://github.com/azeezwaris17/d3ntiq-web-app",
  },
  {
    slug: "clinicqueue",
    title: "ClinicQueue",
    description:
      "Patient intake, triage and queue API with transactional check-in, rule-based triage scoring, a status-validated queue, centralised error handling and Jest and Supertest tests.",
    image: "/images/projects/clinicqueue.svg",
    techStack: [
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Zod",
      "JWT",
      "Helmet",
      "Swagger",
      "Jest",
      "Supertest",
      "Render",
    ],
    badge: "API",
    repo: "https://github.com/azeezwaris17/clinic-queue",
  },
  {
    slug: "accessgate",
    title: "AccessGate",
    description:
      "Event ticketing and check-in platform with JWT-protected APIs, QR-coded tickets and duplicate-safe check-in validation.",
    image: "/images/projects/accessgate.jpg",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Material UI",
      "MongoDB",
      "JWT",
      "Zod",
      "Nodemailer",
    ],
    badge: "Security",
    url: "https://access-gate-gules.vercel.app/",
    repo: "https://github.com/azeezwaris17/access-gate",
  },
  {
    slug: "predictgalore-backoffice",
    title: "PredictGalore: Backoffice",
    description:
      "Admin-facing backoffice for scheduling, managing and publishing sports predictions with role-based controls and predictable data flow.",
    image: "/images/projects/predictgalore-backoffice.jpg",
    techStack: ["Next.js", "TypeScript", "Material UI", "TanStack Query", "Zustand", "React Hook Form", "Zod", "Recharts"],
    badge: "Data",
    url: "https://predict-galore-admin-backoffice-liv.vercel.app/",
    repo: "https://github.com/Predict-Galore/predict-galore-back-office-web",
  },
  {
    slug: "predictgalore-frontoffice",
    title: "PredictGalore: Frontoffice",
    description:
      "User-facing frontoffice for browsing and engaging with published sports predictions, built for performance and a clean UX.",
    image: "/images/projects/predictgalore-frontoffice.jpg",
    techStack: ["Next.js", "TypeScript", "Material UI", "Tailwind CSS", "TanStack Query", "Zustand", "React Hook Form", "Zod"],
    badge: "Data",
    url: "https://predict-galore-front-office-web.vercel.app/",
    repo: "https://github.com/Predict-Galore/predict-galore-front-office-web",
  },
  {
    slug: "rentaride",
    title: "RentARide",
    description:
      "Vehicle booking and reservation platform with search, availability checks and consistent booking lifecycle transitions.",
    image: "/images/projects/rentaride.svg",
    techStack: ["Next.js", "Express.js", "MongoDB", "Tailwind CSS", "Chakra UI"],
    badge: "Marketplace",
    repo: "https://github.com/azeezwaris17/rent_a_ride",
  },
  {
    slug: "luminawell",
    title: "LuminaWell",
    description:
      "Health and wellness tracking platform for activity, hydration, mood and weight with time-series APIs and interactive insights.",
    image: "/images/projects/luminawell.svg",
    techStack: [
      "Next.js",
      "Redux Toolkit",
      "Express.js",
      "MongoDB",
      "Chart.js",
      "Chakra UI",
    ],
    badge: "Wellness",
    url: "https://lumina-well.vercel.app/",
  },
  {
    slug: "timsan-camps",
    title: "TIMSAN Camp Platforms",
    description:
      "Registration platforms for two TIMSAN camps and conferences, TOYCAC'24 (Oyo State) and TCAC (Southwest). Built the 2024 versions with Next.js, Redux Toolkit and MongoDB, then returned in 2026 to move the Southwest platform to a NestJS API on PostgreSQL and Prisma and to build instalment payments with admin-approved receipts.",
    image: "/images/projects/timsan-camps.svg",
    techStack: [
      "Next.js",
      "Redux Toolkit",
      "Chakra UI",
      "MongoDB",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Cloudinary",
      "Docker",
    ],
    badge: "Event",
    url: "https://tcac-sw-2026.vercel.app",
    repo: "https://github.com/TIMSAN-SOUTHWEST/TCAC-SW-WEBSITE",
  },
];
