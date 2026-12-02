import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { siteConfig } from "@/data/site";
import { getBlogPosts } from "@/data/blog";
import { getPortfolioProjects } from "@/data/portfolio-posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/portfolio",
    "/blog",
    "/health-updates",
    "/cv",
    "/contact",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const projectRoutes = getPortfolioProjects().map((project) => ({
    url: `${siteConfig.url}/portfolio/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogRoutes = getBlogPosts().map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
