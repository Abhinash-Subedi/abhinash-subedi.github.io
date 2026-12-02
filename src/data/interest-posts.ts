import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { InterestArea, InterestIconName } from "@/data/interests";

interface InterestFrontmatter {
  title?: string;
  description?: string;
  icon?: string;
  order?: number | string;
  draft?: boolean;
}

const interestsDirectory = path.join(process.cwd(), "content", "interests");

const validIcons: InterestIconName[] = [
  "heart-pulse",
  "bar-chart-3",
  "megaphone",
  "laptop",
];

function asString(value: unknown, fallback = "") {
  if (typeof value === "string") return value;
  return fallback;
}

function asOrder(value: unknown, fallback: number) {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function asIcon(value: unknown): InterestIconName {
  return typeof value === "string" && validIcons.includes(value as InterestIconName)
    ? (value as InterestIconName)
    : "heart-pulse";
}

function readInterest(fileName: string): { area: InterestArea; draft: boolean } {
  const id = fileName.replace(/\.md$/, "");
  const raw = fs.readFileSync(
    path.join(interestsDirectory, fileName),
    "utf8",
  );
  const { data } = matter(raw);
  const frontmatter = data as InterestFrontmatter;

  return {
    draft: frontmatter.draft === true,
    area: {
      id,
      title: asString(frontmatter.title, id.replace(/-/g, " ")),
      description: asString(
        frontmatter.description,
        "No description provided yet.",
      ),
      iconName: asIcon(frontmatter.icon),
      order: asOrder(frontmatter.order, Number.MAX_SAFE_INTEGER),
    },
  };
}

export function getInterests(): InterestArea[] {
  if (!fs.existsSync(interestsDirectory)) return [];

  return fs
    .readdirSync(interestsDirectory)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map(readInterest)
    .filter((entry) => !entry.draft)
    .map((entry) => entry.area)
    .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
}
