import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  healthUpdateCategories,
  type HealthUpdate,
  type HealthUpdateCategory,
} from "@/data/health-updates";

interface HealthUpdateFrontmatter {
  title?: string;
  date?: string | Date;
  category?: string;
  source?: string;
  url?: string;
  summary?: string;
  image?: string;
  imageAlt?: string;
  sample?: boolean;
  draft?: boolean;
}

const healthUpdatesDirectory = path.join(
  process.cwd(),
  "content",
  "health-updates",
);

function asString(value: unknown, fallback = "") {
  if (typeof value === "string") return value;
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  return fallback;
}

function formatDate(value: string) {
  if (!value) return "";
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function asCategory(value: string): HealthUpdateCategory {
  const normalized = value.trim().toLowerCase();
  return (
    healthUpdateCategories.find(
      (category) => category.toLowerCase() === normalized,
    ) ?? "Research & Evidence"
  );
}

function readUpdate(fileName: string): { update: HealthUpdate; draft: boolean } {
  const id = fileName.replace(/\.md$/, "");
  const raw = fs.readFileSync(
    path.join(healthUpdatesDirectory, fileName),
    "utf8",
  );
  const { data, content } = matter(raw);
  const frontmatter = data as HealthUpdateFrontmatter;
  const date = asString(frontmatter.date);
  const headline = asString(frontmatter.title, id.replace(/-/g, " "));
  const image = asString(frontmatter.image).trim();
  const trimmedContent = content.trim();

  return {
    draft: frontmatter.draft === true,
    update: {
      id,
      headline,
      sourceName: asString(frontmatter.source, "Source"),
      publishedDate: formatDate(date),
      date,
      category: asCategory(asString(frontmatter.category)),
      summary: asString(frontmatter.summary, "No summary provided yet."),
      sourceUrl: asString(frontmatter.url, "https://example.com"),
      isPlaceholder: frontmatter.sample === true,
      image: image || undefined,
      imageAlt: asString(frontmatter.imageAlt, headline),
      content: trimmedContent,
      hasFullBrief: trimmedContent.length > 0,
    },
  };
}

export function getHealthUpdates(): HealthUpdate[] {
  if (!fs.existsSync(healthUpdatesDirectory)) return [];

  return fs
    .readdirSync(healthUpdatesDirectory)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map(readUpdate)
    .filter((entry) => !entry.draft)
    .map((entry) => entry.update)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getHealthUpdate(id: string): HealthUpdate | undefined {
  return getHealthUpdates().find((item) => item.id === id);
}
