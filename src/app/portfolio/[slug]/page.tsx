import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { portfolioProjects } from "@/data/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return portfolioProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioProjects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = portfolioProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article className="bg-[var(--color-background)]">
      <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8 sm:py-24">
        <Link
          href="/portfolio"
          className="editorial-link text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
            {project.category}
          </span>
          <span className="text-xs text-[var(--color-secondary)]">
            · {project.timeframe}
          </span>
          {project.isPlaceholder && (
            <span className="rounded-sm bg-[var(--color-surface)] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-[var(--color-accent)]">
              Placeholder Template
            </span>
          )}
        </div>

        <h1 className="mt-4 font-editorial text-4xl leading-tight text-[var(--color-primary)] sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-[var(--color-secondary)]">
          {project.description}
        </p>

        <div className="mt-10 overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="aspect-[16/10] w-full">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-12 space-y-8 border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-6 sm:p-10">
          <div>
            <h2 className="font-editorial text-2xl text-[var(--color-primary)]">
              Project Overview
            </h2>
            <p className="mt-3 text-[17px] leading-[1.78] text-[var(--color-secondary)]">
              {project.overview}
            </p>
          </div>

          <div className="border-t border-[var(--color-border)] pt-8">
            <h2 className="font-editorial text-2xl text-[var(--color-primary)]">
              Structure &amp; Highlights
            </h2>
            <ul className="mt-4 space-y-3 text-base leading-[1.75] text-[var(--color-primary)]/90">
              {project.keyElements.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
