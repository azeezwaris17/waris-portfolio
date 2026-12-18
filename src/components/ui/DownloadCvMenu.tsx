"use client";

import { useEffect, useId, useRef, useState } from "react";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";
import { buttonClasses } from "@/components/ui/ButtonLink";
import { CV_DOWNLOADS } from "@/lib/constants";

/** "Download CV" button that opens a list of CV versions to download. */
export default function DownloadCvMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className={buttonClasses("secondary", "hero", "w-full")}
      >
        <DescriptionOutlinedIcon aria-hidden="true" sx={{ fontSize: "1.125em" }} />
        Download CV
        <KeyboardArrowDownOutlinedIcon
          aria-hidden="true"
          sx={{ fontSize: "1.125em" }}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open ? (
        <ul
          id={menuId}
          aria-label="Choose a CV to download"
          className="absolute right-0 top-full z-30 mt-1 w-[17rem] border border-on-surface bg-raised"
        >
          {CV_DOWNLOADS.map((cv) => (
            <li key={cv.id} className="border-b border-outline-variant last:border-b-0">
              <a
                href={cv.path}
                download={cv.fileName}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between gap-gutter-md px-gutter-md py-3 transition-state hover:bg-raised-hover hover:text-primary"
              >
                <span className="flex flex-col">
                  <span className="font-title text-title-md text-on-surface">{cv.label}</span>
                  <span className="font-label text-label-md uppercase text-on-surface-variant">
                    PDF
                  </span>
                </span>
                <FileDownloadOutlinedIcon
                  aria-hidden="true"
                  sx={{ fontSize: 20 }}
                  className="shrink-0 text-primary"
                />
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
