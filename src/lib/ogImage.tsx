import { ImageResponse } from "next/og";
import { SITE } from "@/lib/constants";

export const OG_SIZE = { width: 1200, height: 630 };

const SKILLS = ["React", "Next.js", "TypeScript", "NestJS", "PostgreSQL", "QA & Testing"];

/** 1200x630 social preview card shared by Open Graph and Twitter. */
export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#f1f5f9",
          background: "linear-gradient(135deg, #020617 0%, #0f172a 55%, #1e1b4b 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#5048e5",
              fontSize: 28,
              fontWeight: 800,
              color: "#ffffff",
            }}
          >
            {">_"}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#94a3b8" }}>
            {SITE.url.replace(/^https?:\/\//, "")}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 800, letterSpacing: -2 }}>
            {SITE.shortName}
          </div>
          <div style={{ display: "flex", marginTop: 12, fontSize: 40, color: "#a5b4fc" }}>
            Full-Stack Developer | QA Specialist
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {SKILLS.map((s) => (
            <div
              key={s}
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: 999,
                border: "2px solid #334155",
                background: "rgba(80,72,229,0.18)",
                fontSize: 24,
                color: "#e2e8f0",
              }}
            >
              {s}
            </div>
          ))}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
