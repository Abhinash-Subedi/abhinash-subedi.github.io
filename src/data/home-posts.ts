import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type {
  HomeAbout,
  HomeHero,
  HomePortfolio,
  HomeSectionHeading,
} from "@/data/home";

type Frontmatter = Record<string, unknown>;

const homeDirectory = path.join(process.cwd(), "content", "home");

function readFrontmatter(fileName: string): Frontmatter {
  const filePath = path.join(homeDirectory, fileName);
  if (!fs.existsSync(filePath)) return {};
  const raw = fs.readFileSync(filePath, "utf8");
  return matter(raw).data as Frontmatter;
}

function asString(value: unknown, fallback = "") {
  if (typeof value === "string") return value;
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  return fallback;
}

function asStringArray(value: unknown, fallback: string[] = []) {
  if (!Array.isArray(value)) return fallback;
  const items = value.filter(
    (item): item is string => typeof item === "string" && item.length > 0,
  );
  return items.length > 0 ? items : fallback;
}

export function getHomeHero(): HomeHero {
  const data = readFrontmatter("hero.md");

  return {
    eyebrow: asString(data.eyebrow),
    heading: asString(data.heading),
    lead: asString(data.lead),
    note: asString(data.note),
    primaryButton: asString(data.primaryButton, "Explore My Portfolio"),
    secondaryButton: asString(data.secondaryButton, "Read My Articles"),
    connectLabel: asString(data.connectLabel, "Connect"),
  };
}

export function getHomeAbout(): HomeAbout {
  const data = readFrontmatter("introduction.md");

  return {
    sectionLabel: asString(data.sectionLabel, "01 · Introduction"),
    heading: asString(data.heading, "A little about me."),
    quote: asString(data.quote),
    paragraphs: asStringArray(data.paragraphs),
    readMoreLabel: asString(data.readMoreLabel, "More About Me"),
  };
}

export function getHomeInterests(): HomeSectionHeading {
  const data = readFrontmatter("interests.md");

  return {
    sectionLabel: asString(data.sectionLabel, "02 · Focus & Curiosity"),
    heading: asString(data.heading, "Areas of Interest"),
  };
}

export function getHomePortfolio(): HomePortfolio {
  const data = readFrontmatter("portfolio.md");

  return {
    sectionLabel: asString(data.sectionLabel, "03 · Portfolio"),
    heading: asString(data.heading, "Selected Work"),
    intro: asString(
      data.intro,
      "Projects, experiences, and work that reflect my learning and professional journey.",
    ),
    linkLabel: asString(data.linkLabel, "Explore All"),
    linkLabelSuffix: asString(data.linkLabelSuffix, "Projects"),
  };
}
