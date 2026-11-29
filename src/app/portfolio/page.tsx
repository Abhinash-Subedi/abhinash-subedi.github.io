import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { portfolioProjects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected work, research, community health activities, advocacy, training, and digital health projects by Prakash Subedi.",
};

export default function PortfolioPage() {
  return (
    <section className="bg-[var(--color-background)]">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl border-b border-[var(--color-border)] pb-8">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
            Portfolio Archive
          </p>
          <h1 className="mt-3 font-editorial text-4xl text-[var(--color-primary)] sm:text-5xl">
            Selected Work
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-secondary)] sm:text-lg">
            Projects, experiences, and work that reflect my learning and
            professional journey. Edit{" "}
            <code className="rounded-sm bg-[var(--color-surface)] px-1.5 py-0.5 text-sm text-[var(--color-primary)]">
              src/data/portfolio.ts
            </code>{" "}
            to add or update entries.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioProjects.map((project, idx) => (
            <article
              key={project.slug}
              className={`group flex flex-col overflow-hidden border border-[var(--color-border)] transition-colors duration-300 hover:border-[var(--color-accent)]/50 ${
                idx % 2 === 1
                  ? "bg-[var(--color-surface-soft)]"
                  : "bg-[var(--color-background)]"
              }`}
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="block aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface)] p-3"
              >
                <div className="h-full w-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-background)]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-350 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-sm bg-[var(--color-accent)] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-background)]">
                    {project.category}
                  </span>
                  <span className="text-xs text-[var(--color-secondary)]">
                    {project.timeframe}
                  </span>
                </div>

                <h2 className="mt-4 font-editorial text-2xl leading-snug text-[var(--color-primary)]">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="transition-colors duration-200 hover:text-[var(--color-accent)]"
                  >
                    {project.title}
                  </Link>
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--color-secondary)]">
                  {project.description}
                </p>

                <div className="mt-6 border-t border-[var(--color-border)] pt-4">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="editorial-link group/link text-sm font-medium"
                  >
                    <span>View Project</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-250 group-hover/link:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
