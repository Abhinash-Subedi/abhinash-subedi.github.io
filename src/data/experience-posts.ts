import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { ExperienceItem } from "@/data/experience";

interface ExperienceFrontmatter {
  role?: string;
  organization?: string;
  duration?: string;
  date?: string | Date;
  location?: string;
  description?: string;
  sample?: boolean;
  draft?: boolean;
}

const experienceDirectory = path.join(process.cwd(), "content", "experience");

function asString(value: unknown, fallback = "") {
  if (typeof value === "string") return value;
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  return fallback;
}

function prettyId(id: string) {
  return id
    .replace(/^\d{4}-\d{2}-\d{2}-/, "")
    .replace(/-sample$/, "")
    .replace(/-/g, " ");
}

function readExperience(fileName: string): {
  item: ExperienceItem;
  draft: boolean;
} {
  const id = fileName.replace(/\.md$/, "");
  const raw = fs.readFileSync(
    path.join(experienceDirectory, fileName),
    "utf8",
  );
  const { data } = matter(raw);
  const frontmatter = data as ExperienceFrontmatter;
  const date = asString(frontmatter.date);
  const location = asString(frontmatter.location);

  return {
    draft: frontmatter.draft === true,
    item: {
      id,
      role: asString(frontmatter.role, prettyId(id)),
      organization: asString(frontmatter.organization, "Organization"),
      duration: asString(frontmatter.duration, "Date not set"),
      date,
      location: location || undefined,
      description: asString(
        frontmatter.description,
        "No description provided yet.",
      ),
      isPlaceholder: frontmatter.sample === true,
    },
  };
}

export function getExperienceItems(): ExperienceItem[] {
  if (!fs.existsSync(experienceDirectory)) return [];

  return fs
    .readdirSync(experienceDirectory)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map(readExperience)
    .filter((entry) => !entry.draft)
    .map((entry) => entry.item)
    .sort((a, b) => b.date.localeCompare(a.date));
}
