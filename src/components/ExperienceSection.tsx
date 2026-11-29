import { experienceHighlights } from "@/data/experience";
import { Reveal } from "@/components/Reveal";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--color-border)] bg-[var(--color-surface)]"
    >
      <Reveal className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
              06 · Experience Highlights
            </p>
            <h2
              id="experience-heading"
              className="mt-3 font-editorial text-4xl leading-[1.15] text-[var(--color-primary)] sm:text-[2.625rem]"
            >
              Path &amp; Practice
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-secondary)]">
              A concise timeline designed to be updated with roles, internships,
              research engagements, and community initiatives. Entries below are
              editable placeholders.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative space-y-6 border-l-2 border-[var(--color-accent)]/35 pl-6 sm:pl-8">
              {experienceHighlights.map((item) => (
                <li key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[30px] top-6 h-2.5 w-2.5 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-background)] sm:-left-[38px]"
                  />
                  <div className="border border-[var(--color-border)] bg-[var(--color-background)] p-6 transition-colors duration-250 hover:border-[var(--color-accent)]/45">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-editorial text-2xl text-[var(--color-primary)]">
                        {item.role}
                      </h3>
                      <span className="text-xs font-medium tracking-wide text-[var(--color-accent)]">
                        {item.duration}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-[var(--color-secondary)]">
                      <span className="font-medium text-[var(--color-primary)]/85">
                        {item.organization}
                      </span>
                      {item.location && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.location}</span>
                        </>
                      )}
                      {item.isPlaceholder && (
                        <span className="rounded-sm bg-[var(--color-surface)] px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-accent)]">
                          Placeholder
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-[1.7] text-[var(--color-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
