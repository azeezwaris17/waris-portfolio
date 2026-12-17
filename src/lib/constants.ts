const DEFAULT_SITE_URL = "https://waris-portfolio-five.vercel.app";

export const SITE = {
  name: "Waris Olakuleyin Azeez",
  shortName: "Waris Azeez",
  title: "Waris Azeez | Full-Stack Developer & QA Specialist",
  description:
    "Portfolio of Waris Azeez, a Full-Stack Developer building web applications with React, Next.js, NestJS and PostgreSQL, with hands-on quality management and software testing experience.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL).replace(/\/$/, ""),
  email: "azeezwaris17@gmail.com",
  location: "Lagos, Nigeria",
  github: "https://github.com/azeezwaris17",
  linkedin: "https://www.linkedin.com/in/waris-azeez-134523216",
  cvPath: "/files/Waris_Azeez_CV.pdf",
  cvDownloadName: "Waris_Olakuleyin_Azeez_CV.pdf",
} as const;
