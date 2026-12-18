import PageSection from "@/components/layout/PageSection";
import SectionHeading from "@/components/ui/SectionHeading";

const paragraphs = [
  [
    "I'm a Full-Stack Software Engineer with 3 years of experience designing, developing, and maintaining scalable, responsive web applications across the stack, from React and Next.js interfaces to NestJS and Express.js APIs (REST and GraphQL) backed by PostgreSQL, MongoDB, Redis and Prisma ORM.",
    "At D3NTIQ I built both the frontend and backend of a multi-tenant dental management platform, including role-based access, real-time messaging, and interactive 3D odontograms. I care about clean, maintainable code: Clean Architecture, SOLID principles, and automated tests with Jest and Vitest.",
  ],
  [
    "Most recently I worked as a Quality Management Specialist at Transsion, field-testing mobile devices, running smoke and regression testing across software releases, and managing defects in Jira and UTP. That quality-driven approach carries straight into how I build and review software.",
    "I have a background in Life Sciences (B.Sc. Zoology, University of Ibadan) and a strong interest in bioinformatics, cybersecurity, and data analysis—always looking for ways to grow as an engineer and deliver meaningful impact.",
  ],
];

export default function AboutSection() {
  return (
    <PageSection id="about" tone="raised">
      <div className="grid grid-cols-1 gap-gutter-md lg:grid-cols-12 lg:gap-gutter-xl">
        <SectionHeading
          eyebrow="01 / About Me"
          title="Engineering with quality built in."
          className="lg:col-span-4"
        />
        <div className="grid grid-cols-1 gap-gutter-md pt-2 md:grid-cols-2 md:gap-gutter-lg md:pt-0 lg:col-span-8">
          {paragraphs.map((column, i) => (
            <div key={i} className="flex flex-col gap-gutter-md">
              {column.map((text) => (
                <p
                  key={text}
                  className="text-pretty font-body text-body-md text-on-surface-variant"
                >
                  {text}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </PageSection>
  );
}
