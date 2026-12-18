import PageSection from "@/components/layout/PageSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";

// Newest first. Array.prototype.toSorted is stable, so equal years keep data order.
const sortedCertifications = certifications.toSorted((a, b) => Number(b.year) - Number(a.year));

/*
 * Both columns stretch to the height of the taller one. Each list is a flex column
 * whose rows share the spare height, so neither side looks shorter or emptier.
 */
export default function CredentialsSection() {
  return (
    <PageSection id="credentials" tone="raised">
      <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12 lg:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-lg lg:col-span-6">
          <SectionHeading eyebrow="05 / Education" title="Academic Background" size="headline" />
          <ul className="flex flex-1 flex-col gap-gutter-md">
            {education.map((e) => (
              <li key={`${e.school}-${e.start}`} className="flex flex-1 flex-col">
                <article className="flex flex-1 flex-col justify-center gap-gutter-xs border border-outline-variant bg-surface p-gutter-md md:gap-gutter-sm md:p-gutter-lg">
                  {/* Date sits above the title on mobile and beside it from md. */}
                  <div className="flex flex-col-reverse gap-gutter-xs md:flex-row md:items-baseline md:justify-between md:gap-gutter-md">
                    <h3 className="font-title text-title-md text-on-surface">{e.program}</h3>
                    <span className="shrink-0 font-label text-label-md tabular-nums text-on-surface-variant">
                      {e.start} — {e.end}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-primary">{e.school}</p>
                  {e.description ? (
                    <p className="text-pretty font-body text-body-sm text-on-surface-variant">
                      {e.description}
                    </p>
                  ) : null}
                </article>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-lg pt-2 lg:col-span-6 lg:pt-0">
          <SectionHeading
            eyebrow="06 / Certifications"
            title="Verified Credentials"
            size="headline"
          />
          <ul className="flex flex-1 flex-col divide-y divide-outline-variant border border-outline-variant bg-surface">
            {sortedCertifications.map((c) => (
              <li
                key={c.title}
                className="flex flex-1 flex-col justify-center gap-gutter-xs p-3 md:flex-row md:items-center md:justify-between md:gap-gutter-md md:p-gutter-md"
              >
                <span className="font-title text-title-md text-on-surface">{c.title}</span>
                <span className="shrink-0 font-label text-label-md tabular-nums text-on-surface-variant">
                  {c.issuer} · {c.year}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PageSection>
  );
}
