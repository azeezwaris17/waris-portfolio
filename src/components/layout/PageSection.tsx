import type { ReactNode } from "react";

type PageSectionProps = {
  id?: string;
  /** "raised" uses the raised surface, alternating with the default page surface. */
  tone?: "default" | "raised";
  children: ReactNode;
};

/** Full-width band with a bottom rule and the centred 1200px content column. */
export default function PageSection({ id, tone = "default", children }: PageSectionProps) {
  return (
    <section
      id={id}
      className={`border-b border-outline-variant ${tone === "raised" ? "bg-raised" : ""}`}
    >
      <div className="mx-auto max-w-[1200px] px-gutter-md py-10 md:px-page-margin md:py-section">
        {children}
      </div>
    </section>
  );
}
