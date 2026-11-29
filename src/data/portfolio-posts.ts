import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { PortfolioProject } from "@/data/portfolio";

interface PortfolioFrontmatter {
  title?: string;
  category?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  timeframe?: string;
  order?: number | string;
  overview?: string;
  keyElements?: string[];
  sample?: boolean;
  draft?: boolean;
}

const portfolioDirectory = path.join(process.cwd(), "content", "portfolio");

function asString(value: unknown, fallback = "") {
  if (typeof value === "string") return value;
  return fallback;
}

function asOrder(value: unknown, fallback: number) {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function asStringArray(value: unknown, fallback: string[] = []) {
  if (!Array.isArray(value)) return fallback;
  const items = value.filter(
    (item): item is string => typeof item === "string" && item.length > 0,
  );
  return items.length > 0 ? items : fallback;
}

function readProject(fileName: string): {
  project: PortfolioProject;
  draft: boolean;
} {
  const slug = fileName.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(portfolioDirectory, fileName), "utf8");
  const { data } = matter(raw);
  const frontmatter = data as PortfolioFrontmatter;

  return {
    draft: frontmatter.draft === true,
    project: {
      slug,
      title: asString(frontmatter.title, slug.replace(/-/g, " ")),
      category: asString(frontmatter.category, "Project"),
      description: asString(frontmatter.description, "No description provided yet."),
      image: asString(frontmatter.image, "/images/portfolio-program.svg"),
      imageAlt: asString(frontmatter.imageAlt, "Illustration for this project"),
      timeframe: asString(frontmatter.timeframe, "Ongoing"),
      order: asOrder(frontmatter.order, Number.MAX_SAFE_INTEGER),
      isPlaceholder: frontmatter.sample === true,
      overview: asString(frontmatter.overview, "No overview provided yet."),
      keyElements: asStringArray(frontmatter.keyElements),
    },
  };
}

export function getPortfolioProjects(): PortfolioProject[] {
  if (!fs.existsSync(portfolioDirectory)) return [];

  return fs
    .readdirSync(portfolioDirectory)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map(readProject)
    .filter((entry) => !entry.draft)
    .map((entry) => entry.project)
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

export function getPortfolioProject(slug: string): PortfolioProject | undefined {
  return getPortfolioProjects().find((project) => project.slug === slug);
}
