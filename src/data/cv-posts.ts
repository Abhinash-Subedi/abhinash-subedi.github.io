import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { CvProfile, EducationItem, TrainingItem } from "@/data/cv";

interface ProfileFrontmatter {
  summary?: string;
  skills?: string[] | string;
}

interface EducationFrontmatter {
  degree?: string;
  institution?: string;
  duration?: string;
  date?: string | Date;
  details?: string;
  draft?: boolean;
}

interface TrainingFrontmatter {
  title?: string;
  provider?: string;
  year?: string;
  date?: string | Date;
  draft?: boolean;
}

const cvDirectory = path.join(process.cwd(), "content", "cv");
const profileFile = path.join(cvDirectory, "profile.md");
const educationDirectory = path.join(cvDirectory, "education");
const trainingDirectory = path.join(cvDirectory, "training");

function asString(value: unknown, fallback = "") {
  if (typeof value === "string") return value;
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  return fallback;
}

function asStringArray(value: unknown) {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === "string");
  }
  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function readMarkdown(filePath: string) {
  return matter(fs.readFileSync(filePath, "utf8")).data;
}

function readEducation(fileName: string): { item: EducationItem; draft: boolean } {
  const id = fileName.replace(/\.md$/, "");
  const frontmatter = readMarkdown(
    path.join(educationDirectory, fileName),
  ) as EducationFrontmatter;
  const date = asString(frontmatter.date);

  return {
    draft: frontmatter.draft === true,
    item: {
      id,
      degree: asString(frontmatter.degree, id.replace(/-/g, " ")),
      institution: asString(frontmatter.institution, "Institution"),
      duration: asString(frontmatter.duration, "Date not set"),
      date,
      details: asString(frontmatter.details, "No details provided yet."),
    },
  };
}

function readTraining(fileName: string): { item: TrainingItem; draft: boolean } {
  const id = fileName.replace(/\.md$/, "");
  const frontmatter = readMarkdown(
    path.join(trainingDirectory, fileName),
  ) as TrainingFrontmatter;
  const date = asString(frontmatter.date);

  return {
    draft: frontmatter.draft === true,
    item: {
      id,
      title: asString(frontmatter.title, id.replace(/-/g, " ")),
      provider: asString(frontmatter.provider, "Provider"),
      year: asString(frontmatter.year, "Year not set"),
      date,
    },
  };
}

function readEntries<T>(directory: string, reader: (file: string) => { item: T; draft: boolean }) {
  if (!fs.existsSync(directory)) return [];

  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map(reader)
    .filter((entry) => !entry.draft)
    .map((entry) => entry.item);
}

export function getCvProfile(): CvProfile {
  if (!fs.existsSync(profileFile)) return { summary: "", coreCompetencies: [] };

  const frontmatter = readMarkdown(profileFile) as ProfileFrontmatter;
  return {
    summary: asString(frontmatter.summary),
    coreCompetencies: asStringArray(frontmatter.skills),
  };
}

export function getEducationItems(): EducationItem[] {
  return readEntries(educationDirectory, readEducation).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}

export function getTrainingItems(): TrainingItem[] {
  return readEntries(trainingDirectory, readTraining).sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}
