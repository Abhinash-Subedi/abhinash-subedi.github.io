import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { portfolioProjects } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function PortfolioSection() {
  const featured = portfolioProjects[0];
  const secondary = portfolioProjects.slice(1, 3);

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="border-b border-[var(--color-border)] bg-[var(--color-background)]"
    >
      <Reveal className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-border)] pb-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
              03 · Portfolio
            </p>
            <h2
              id="portfolio-heading"
              className="mt-3 font-editorial text-4xl leading-[1.15] text-[var(--color-primary)] sm:text-[2.625rem]"
            >
              Selected Work
            </h2>
            <p className="mt-3 text-base text-[var(--color-secondary)]">
              Projects, experiences, and work that reflect my learning and
              professional journey.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="editorial-link group shrink-0 text-sm font-medium"
          >
            <span>Explore All {portfolioProjects.length} Projects</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Featured primary project (soft blue-gray editorial panel) */}
        {featured && (
          <article className="group mt-12 grid overflow-hidden border border-[var(--color-border-strong)] bg-[var(--color-surface)] transition-colors duration-300 hover:border-[var(--color-accent)]/60 lg:grid-cols-12">
            <Link
              href={`/portfolio/${featured.slug}`}
              className="block aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-primary)]/5 p-4 sm:p-6 lg:col-span-7 lg:border-b-0 lg:border-r"
            >
              <div className="h-full w-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-background)]">
                <img
                  src={featured.image}
                  alt={featured.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-350 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Link>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-sm bg-[var(--color-primary)] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-background)]">
                    {featured.category}
                  </span>
                  {featured.isPlaceholder && (
                    <span className="text-[11px] uppercase tracking-wider text-[var(--color-secondary)]">
                      Template
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-editorial text-2xl leading-snug text-[var(--color-primary)] sm:text-[1.875rem]">
                  <Link
                    href={`/portfolio/${featured.slug}`}
                    className="transition-colors duration-200 hover:text-[var(--color-accent)]"
                  >
                    {featured.title}
                  </Link>
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[var(--color-secondary)] sm:text-base">
                  {featured.description}
                </p>
              </div>

              <div className="mt-8 border-t border-[var(--color-border-strong)] pt-5">
                <Link
                  href={`/portfolio/${featured.slug}`}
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
        )}

        {/* Two supporting featured projects with subtle tonal variation */}
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {secondary.map((project, idx) => (
            <article
              key={project.slug}
              className={`group flex flex-col overflow-hidden border border-[var(--color-border)] transition-all duration-300 hover:border-[var(--color-accent)]/50 ${
                idx === 1
                  ? "bg-[var(--color-surface-soft)]"
                  : "bg-[var(--color-background)]"
              }`}
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="block aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface)] p-3.5"
              >
                <div className="h-full w-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-background)]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-350 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </Link>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-sm bg-[var(--color-accent)] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-background)]">
                    {project.category}
                  </span>
                  {project.isPlaceholder && (
                    <span className="text-[11px] uppercase tracking-wider text-[var(--color-secondary)]">
                      Template
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-editorial text-2xl leading-snug text-[var(--color-primary)]">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="transition-colors duration-200 hover:text-[var(--color-accent)]"
                  >
                    {project.title}
                  </Link>
                </h3>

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
      </Reveal>
    </section>
  );
}
