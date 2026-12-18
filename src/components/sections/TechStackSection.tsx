"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import AnalyticsOutlinedIcon from "@mui/icons-material/AnalyticsOutlined";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import DnsOutlinedIcon from "@mui/icons-material/DnsOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import PageSection from "@/components/layout/PageSection";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import { techStack } from "@/data/techstack";
import type { TechCategoryKey } from "@/types/tech";

type FilterKey = "all" | "engineering" | "infra-qa" | "data";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "engineering", label: "Engineering" },
  { key: "infra-qa", label: "DevOps & QA" },
  { key: "data", label: "Data & Bio" },
];

const GROUP: Record<TechCategoryKey, Exclude<FilterKey, "all">> = {
  frontend: "engineering",
  backend: "engineering",
  database: "engineering",
  devops: "infra-qa",
  qa: "infra-qa",
  data: "data",
};

const ICON_SX = { fontSize: "inherit" } as const;
const ICONS: Record<TechCategoryKey, ReactNode> = {
  frontend: <CodeOutlinedIcon sx={ICON_SX} />,
  backend: <DnsOutlinedIcon sx={ICON_SX} />,
  database: <StorageOutlinedIcon sx={ICON_SX} />,
  devops: <CloudUploadOutlinedIcon sx={ICON_SX} />,
  qa: <VerifiedOutlinedIcon sx={ICON_SX} />,
  data: <AnalyticsOutlinedIcon sx={ICON_SX} />,
};

/** Data stores some items as "A, B"; the design shows each as its own chip. */
const splitItems = (items: string[]) =>
  items.flatMap((item) => item.split(",").map((s) => s.trim()).filter(Boolean));

export default function TechStackSection() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const visible = techStack.filter((c) => filter === "all" || GROUP[c.key] === filter);

  return (
    <PageSection id="stack">
      <div className="mb-6 flex flex-col justify-between gap-gutter-md md:mb-10 md:flex-row md:items-end md:gap-gutter-lg">
        <SectionHeading eyebrow="02 / Tech Stack" title="Tools & Capabilities" />

        <div
          role="group"
          aria-label="Filter tech stack"
          className="flex flex-wrap items-center gap-gutter-xs md:gap-gutter-sm"
        >
          {FILTERS.map((f) => {
            const selected = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(f.key)}
                className={`border px-3 py-1.5 font-label text-label-md transition-state ${
                  selected
                    ? "border-on-surface bg-on-surface text-surface-lowest"
                    : "border-outline-variant bg-raised text-on-surface hover:border-on-surface"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-2 md:gap-gutter-lg lg:grid-cols-3">
        {visible.map((c) => (
          <li key={c.key}>
            <article className="flex h-full flex-col gap-gutter-sm border border-outline-variant bg-raised p-gutter-md md:gap-gutter-md md:p-gutter-lg">
              <header className="flex items-center justify-between border-b border-outline-variant pb-2 md:pb-3">
                <h3 className="font-title text-title-md text-on-surface md:text-title-lg">{c.title}</h3>
                <span
                  aria-hidden="true"
                  className={`text-[18px] md:text-[20px] ${c.key === "qa" ? "text-secondary" : "text-primary"}`}
                >
                  {ICONS[c.key]}
                </span>
              </header>
              <ul className="flex flex-wrap gap-gutter-xs md:gap-gutter-sm" aria-label={`${c.title} technologies`}>
                {splitItems(c.items).map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
