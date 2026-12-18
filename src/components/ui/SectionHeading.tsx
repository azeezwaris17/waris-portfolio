type SectionHeadingProps = {
  /** Numbered eyebrow, e.g. "01 / About Me". */
  eyebrow: string;
  title: string;
  /** "display" is the serif section title, "headline" the compact sans title. */
  size?: "display" | "headline";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  size = "display",
  className = "",
}: SectionHeadingProps) {
  const titleClasses =
    size === "display"
      ? "font-display text-display-lg-mobile md:text-display-lg text-balance"
      : "font-headline text-headline-md md:text-headline-lg";

  return (
    <div className={`flex flex-col gap-gutter-xs md:gap-gutter-sm ${className}`.trim()}>
      <span className="font-label text-label-md uppercase text-primary">{eyebrow}</span>
      <h2 className={`${titleClasses} text-on-surface`}>{title}</h2>
    </div>
  );
}
