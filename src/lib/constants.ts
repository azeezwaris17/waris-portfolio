const DEFAULT_SITE_URL = "https://waris-portfolio-five.vercel.app";

export const SITE = {
  name: "Waris Olakuleyin Azeez",
  shortName: "Waris Azeez",
  title: "Waris Azeez | Full-Stack Developer & QA Specialist",
  description:
    "Portfolio of Waris Azeez, a Full-Stack Developer with 3 years of experience building web applications with React, Next.js, NestJS and PostgreSQL, with hands-on quality management and software testing experience.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL).replace(/\/$/, ""),
  email: "azeezwaris17@gmail.com",
  location: "Lagos, Nigeria",
  github: "https://github.com/azeezwaris17",
  linkedin: "https://www.linkedin.com/in/waris-olakuleyin-azeez",
} as const;

/** CV versions offered by the hero "Download CV" menu. Files live in public/files. */
export const CV_DOWNLOADS = [
  {
    id: "full-stack",
    label: "Full-Stack Developer",
    path: "/files/Waris_Olakuleyin_Azeez_Full-Stack_CV.pdf",
    fileName: "Waris_Olakuleyin_Azeez_Full-Stack_CV.pdf",
  },
  {
    id: "frontend",
    label: "Frontend Developer",
    path: "/files/Waris_Olakuleyin_Azeez_Frontend_CV.pdf",
    fileName: "Waris_Olakuleyin_Azeez_Frontend_CV.pdf",
  },
  {
    id: "backend",
    label: "Backend Developer",
    path: "/files/Waris_Olakuleyin_Azeez_Backend_CV.pdf",
    fileName: "Waris_Olakuleyin_Azeez_Backend_CV.pdf",
  },
  {
    id: "qa",
    label: "QA / QM Engineer",
    path: "/files/Waris_Olakuleyin_Azeez_QA_CV.pdf",
    fileName: "Waris_Olakuleyin_Azeez_QA_CV.pdf",
  },
] as const;
