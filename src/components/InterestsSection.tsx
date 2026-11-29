import { BarChart3, HeartPulse, Laptop, Megaphone } from "lucide-react";
import { getInterests } from "@/data/interest-posts";
import type { InterestArea } from "@/data/interests";
import { getHomeInterests } from "@/data/home-posts";
import { Reveal } from "@/components/Reveal";

const iconMap: Record<InterestArea["iconName"], typeof HeartPulse> = {
  "heart-pulse": HeartPulse,
  "bar-chart-3": BarChart3,
  megaphone: Megaphone,
  laptop: Laptop,
};

export function InterestsSection() {
  const interests = getInterests();
  const section = getHomeInterests();

  return (
    <section
      id="interests"
      aria-labelledby="interests-heading"
      className="border-b border-[var(--color-border)] bg-[var(--color-surface)]"
    >
      <Reveal className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border-strong)] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
              {section.sectionLabel}
            </p>
            <h2
              id="interests-heading"
              className="mt-3 font-editorial text-4xl leading-[1.15] text-[var(--color-primary)] sm:text-[2.625rem]"
            >
              {section.heading}
            </h2>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {interests.map((area, index) => {
            const Icon = iconMap[area.iconName];
            const isHighlighted = index % 2 === 0;
            return (
              <article
                key={area.id}
                className={`group flex flex-col border-t-2 border-t-[var(--color-accent)] border-x border-b border-[var(--color-border)] p-6 transition-all duration-250 hover:-translate-y-0.5 hover:border-[var(--color-accent)]/50 ${
                  isHighlighted
                    ? "bg-[var(--color-background)]"
                    : "bg-[var(--color-background)]/80 hover:bg-[var(--color-background)]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.18em] text-[var(--color-secondary)]">
                    0{index + 1}
                  </span>
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-sm transition-colors duration-250 ${
                      isHighlighted
                        ? "bg-[var(--color-primary)] text-[var(--color-background)]"
                        : "bg-[var(--color-surface)] text-[var(--color-accent)] group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-background)]"
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-6 font-editorial text-[1.375rem] text-[var(--color-primary)]">
                  {area.title}
                </h3>
                <p className="mt-2.5 text-left text-sm leading-relaxed text-[var(--color-secondary)]">
                  {area.description}
                </p>
              </article>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
