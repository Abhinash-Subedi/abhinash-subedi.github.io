"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Newspaper } from "lucide-react";
import {
  healthUpdateCategories,
  healthUpdates,
  type HealthUpdateCategory,
} from "@/data/health-updates";
import { Reveal } from "@/components/Reveal";

interface HealthUpdatesSectionProps {
  showViewAll?: boolean;
  maxItems?: number;
}

export function HealthUpdatesSection({
  showViewAll = true,
  maxItems,
}: HealthUpdatesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | HealthUpdateCategory
  >("All");

  const filteredUpdates =
    selectedCategory === "All"
      ? healthUpdates
      : healthUpdates.filter((item) => item.category === selectedCategory);

  const displayedUpdates =
    typeof maxItems === "number"
      ? filteredUpdates.slice(0, maxItems)
      : filteredUpdates;

  return (
    <section
      id="health-updates"
      aria-labelledby="health-updates-heading"
      className="border-b border-[var(--color-border)] bg-[var(--color-background)]"
    >
      <Reveal className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24 lg:py-28">
        {/* Briefing Header */}
        <div className="flex flex-col justify-between gap-6 border-b-2 border-[var(--color-primary)] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
              <Newspaper className="h-3.5 w-3.5" aria-hidden="true" />
              <span>05 · Curated News Briefing</span>
            </div>
            <h2
              id="health-updates-heading"
              className="mt-3 font-editorial text-4xl leading-[1.15] text-[var(--color-primary)] sm:text-[2.625rem]"
            >
              Public Health Updates
            </h2>
            <p className="mt-3 text-base text-[var(--color-secondary)]">
              Important health news, research, policies, and developments from
              Nepal and around the world.
            </p>
          </div>

          {showViewAll && (
            <Link
              href="/health-updates"
              className="group inline-flex shrink-0 items-center gap-2 rounded-sm border border-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-[var(--color-accent)] transition-colors duration-250 hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] hover:text-[var(--color-background)]"
            >
              <span>View All Health Updates</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>

        {/* Attribution & filter bar */}
        <div className="mt-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <p className="max-w-xl text-xs leading-relaxed text-[var(--color-secondary)]">
            Curated summaries link directly to original publishers and remain
            separate from personal essays. Entries below are sample
            placeholders.
          </p>

          <div
            role="tablist"
            aria-label="Filter public health updates by category"
            className="flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "All"}
              onClick={() => setSelectedCategory("All")}
              className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                selectedCategory === "All"
                  ? "bg-[var(--color-primary)] text-[var(--color-background)]"
                  : "bg-[var(--color-surface-subtle)] text-[var(--color-secondary)] hover:bg-[var(--color-surface)] hover:text-[var(--color-primary)]"
              }`}
            >
              All Topics
            </button>
            {healthUpdateCategories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  selectedCategory === category
                    ? "bg-[var(--color-primary)] text-[var(--color-background)]"
                    : "bg-[var(--color-surface-subtle)] text-[var(--color-secondary)] hover:bg-[var(--color-surface)] hover:text-[var(--color-primary)]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial News Briefing Grid (max 4 items on homepage) */}
        <div className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-2">
          {displayedUpdates.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between border-t border-[var(--color-border-strong)] pt-6 transition-colors duration-250"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium uppercase tracking-[0.15em] text-[var(--color-accent)]">
                    {item.category}
                  </span>
                  <span className="text-xs text-[var(--color-secondary)]">
                    {item.publishedDate}
                  </span>
                </div>

                <h3 className="mt-3 font-editorial text-[1.375rem] leading-[1.3] text-[var(--color-primary)]">
                  {item.headline}
                </h3>

                <p className="mt-2 text-xs font-medium text-[var(--color-secondary)]">
                  {item.sourceName}
                  {item.isPlaceholder ? " · Sample Placeholder" : ""}
                </p>

                <p className="mt-3 text-sm leading-[1.7] text-[var(--color-secondary)]">
                  {item.summary}
                </p>
              </div>

              <div className="mt-5">
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-xs font-medium uppercase tracking-[0.12em]"
                >
                  <span>Read Original Source</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
