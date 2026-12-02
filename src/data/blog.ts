import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  publishedAt: string;
  date: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  socialImage: string;
  language: string;
  content: string;
}

interface BlogFrontmatter {
  title?: string;
  date?: string | Date;
  category?: string;
  excerpt?: string;
  readingTime?: string;
  image?: string;
  imageAlt?: string;
  socialImage?: string;
  language?: string;
  draft?: boolean;
}

const blogDirectory = path.join(process.cwd(), "content", "blog");
const wordsPerMinute = 200;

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

function plainText(markdown: string) {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[>*_~#]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function excerptFrom(content: string, max = 180) {
  const text = plainText(content);
  return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
}

function readingTimeFrom(content: string) {
  const count = plainText(content).split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(count / wordsPerMinute))} min read`;
}

function readPost(fileName: string): { post: BlogPost; draft: boolean } {
  const slug = fileName.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(blogDirectory, fileName), "utf8");
  const { data, content } = matter(raw);
  const frontmatter = data as BlogFrontmatter;
  const body = content.trim();
  const date = asString(frontmatter.date);
  const title = asString(frontmatter.title, slug.replace(/-/g, " "));

  return {
    draft: frontmatter.draft === true,
    post: {
      slug,
      title,
      category: asString(frontmatter.category, "Daily Learning"),
      excerpt: asString(frontmatter.excerpt, excerptFrom(body)),
      publishedAt: formatDate(date),
      date,
      readingTime: asString(frontmatter.readingTime, readingTimeFrom(body)),
      image: asString(frontmatter.image, "/images/blog-journey.svg"),
      imageAlt: asString(frontmatter.imageAlt, `Cover image for ${title}`),
      socialImage: asString(
        frontmatter.socialImage,
        asString(frontmatter.image, "/images/blog-journey.svg"),
      ),
      language: asString(frontmatter.language, "ne"),
      content: body,
    },
  };
}

export function getBlogPosts(): BlogPost[] {
  if (!fs.existsSync(blogDirectory)) return [];

  return fs
    .readdirSync(blogDirectory)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map(readPost)
    .filter((entry) => !entry.draft)
    .map((entry) => entry.post)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return getBlogPosts().find((post) => post.slug === slug);
}
