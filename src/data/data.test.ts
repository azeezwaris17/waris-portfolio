import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { certifications } from "@/data/certifications";
import { techStack } from "@/data/techstack";

const publicDir = path.join(process.cwd(), "public");

describe("projects data", () => {
  it("has unique slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("points every image at a file that exists", () => {
    for (const p of projects) {
      expect(existsSync(path.join(publicDir, p.image)), `${p.slug}: ${p.image}`).toBe(true);
    }
  });

  it("uses https for every live demo and repository link", () => {
    for (const p of projects) {
      for (const link of [p.url, p.repo]) {
        if (link) expect(link, p.slug).toMatch(/^https:\/\//);
      }
    }
  });

  it("never uses a repository URL as the live demo", () => {
    for (const p of projects) {
      if (p.url) expect(p.url, p.slug).not.toContain("github.com");
    }
  });

  it("has a description and at least one technology for every project", () => {
    for (const p of projects) {
      expect(p.description.length, p.slug).toBeGreaterThan(20);
      expect(p.techStack.length, p.slug).toBeGreaterThan(0);
    }
  });
});

describe("experience data", () => {
  it("lists the roles that appear on the CV", () => {
    const companies = experience.map((e) => e.company);
    expect(companies).toEqual(["Transsion Holdings", "D3NTIQ", "Predict Galore"]);
  });

  it("gives D3NTIQ the Full-Stack Developer title", () => {
    expect(experience.find((e) => e.company === "D3NTIQ")?.title).toBe("Full-Stack Developer");
  });
});

describe("certifications and tech stack", () => {
  it("includes a year for every certification", () => {
    for (const c of certifications) expect(c.year, c.title).toMatch(/^\d{4}$/);
  });

  it("has unique category keys", () => {
    const keys = techStack.map((t) => t.key);
    expect(new Set(keys).size).toBe(keys.length);
  });
});
