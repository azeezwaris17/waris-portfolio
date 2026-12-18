import PageSection from "@/components/layout/PageSection";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import { experience } from "@/data/experience";

export default function JourneySection() {
  return (
    <PageSection id="experience">
      <SectionHeading
        eyebrow="04 / Experience"
        title="Professional Journey"
        className="mb-6 md:mb-10"
      />
      <ol className="divide-y divide-outline-variant border-y border-strong">
        {experience.map((role, i) => (
          <li
            key={`${role.company}-${role.start}`}
            className="grid grid-cols-1 gap-gutter-sm py-6 lg:grid-cols-12 lg:gap-gutter-lg lg:py-8"
          >
            <div className="flex flex-col gap-gutter-sm lg:col-span-4 lg:gap-gutter-xs">
              <span
                className={`font-label text-label-md uppercase tabular-nums ${
                  i === 0 ? "text-secondary" : "text-on-surface-variant"
                }`}
              >
                {role.start} — {role.end}
              </span>
              <h3 className="font-title text-title-lg text-on-surface">{role.title}</h3>
              <p className="font-body text-body-sm text-primary md:text-body-md">{role.company}</p>
            </div>
            <div className="flex flex-col gap-gutter-sm lg:col-span-8 lg:gap-gutter-md">
              <p className="font-body text-body-sm text-on-surface md:text-body-md">
                {role.summary}
              </p>
              {role.highlights?.length ? (
                <ul className="flex list-disc flex-col gap-gutter-xs pl-4 font-body text-body-sm text-on-surface-variant md:gap-gutter-sm md:pl-5">
                  {role.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              ) : null}
              {role.tech?.length ? (
                <ul
                  className="flex flex-wrap gap-gutter-xs pt-1 md:gap-gutter-sm"
                  aria-label="Technologies"
                >
                  {role.tech.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </PageSection>
  );
}
