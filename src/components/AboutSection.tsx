import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { getHomeAbout } from "@/data/home-posts";

export function AboutSection() {
  const about = getHomeAbout();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--color-border)] bg-[var(--color-background)]"
    >
      <Reveal className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
              {about.sectionLabel}
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-editorial text-4xl leading-[1.15] text-[var(--color-primary)] sm:text-[2.625rem]"
            >
              {about.heading}
            </h2>
          </div>

          <div className="lg:col-span-8">
            <blockquote className="border-l-2 border-[var(--color-accent)] pl-5 font-editorial text-xl leading-snug text-[var(--color-primary)] sm:text-2xl">
              &ldquo;{about.quote}&rdquo;
            </blockquote>

            <div className="mt-7 space-y-5 readable-text text-base text-[var(--color-primary)]/90 sm:text-[1.0625rem]">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0 ? undefined : "text-[var(--color-secondary)]"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-9">
              <Link href="/about" className="editorial-link group text-sm font-medium">
                <span>{about.readMoreLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
