import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

export function buildMetadata(overrides: Metadata = {}): Metadata {
  return {
    metadataBase: new URL(SITE.url),
    title: { default: SITE.title, template: `%s | ${SITE.shortName}` },
    description: SITE.description,
    applicationName: SITE.shortName,
    authors: [{ name: SITE.name, url: SITE.url }],
    creator: SITE.name,
    alternates: { canonical: "/" },
    openGraph: {
      title: SITE.title,
      description: SITE.description,
      url: "/",
      siteName: SITE.shortName,
      type: "website",
      locale: "en_NG",
    },
    twitter: {
      card: "summary_large_image",
      title: SITE.title,
      description: SITE.description,
    },
    robots: { index: true, follow: true },
    ...overrides,
  };
}

/** schema.org Person data for search engines. */
export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    url: SITE.url,
    email: `mailto:${SITE.email}`,
    jobTitle: "Full-Stack Developer",
    description: SITE.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lagos",
      addressCountry: "NG",
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of Ibadan" },
    sameAs: [SITE.github, SITE.linkedin],
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "GraphQL",
      "Quality Management",
      "Software Testing",
    ],
  };
}

/** Serialise JSON-LD safely for inline <script> use. */
export function toJsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
