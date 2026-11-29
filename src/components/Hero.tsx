import Link from "next/link";
import { ArrowRight, Linkedin, Mail } from "lucide-react";
import { siteConfig, sitePath } from "@/data/site";
import { getHomeHero } from "@/data/home-posts";

export function Hero() {
  const hero = getHomeHero();

  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-[var(--color-border)] bg-[var(--color-background)]"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:py-28">
        {/* Left column: Editorial typography */}
        <div className="lg:col-span-7">
          <div className="hero-animate flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--color-accent)]" aria-hidden="true" />
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-accent)]">
              {hero.eyebrow}
            </p>
          </div>

          <h1
            id="hero-heading"
            className="hero-animate hero-delay-1 mt-6 font-editorial text-[2.6rem] leading-[1.06] text-[var(--color-primary)] sm:text-6xl lg:text-[4.125rem]"
          >
            {hero.heading}
          </h1>

          <p className="hero-animate hero-delay-2 mt-7 readable-text text-lg text-[var(--color-primary)]/90 sm:text-[1.1875rem]">
            {hero.lead}
          </p>

          <p className="hero-animate hero-delay-2 mt-4 readable-text text-base text-[var(--color-secondary)]">
            {hero.note}
          </p>

          <div className="hero-animate hero-delay-3 mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2.5 rounded-sm bg-[var(--color-primary)] px-6 py-3.5 text-sm font-medium text-[var(--color-background)] transition-colors duration-250 hover:bg-[var(--color-accent)]"
            >
              <span>{hero.primaryButton}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-accent)]/35 bg-transparent px-6 py-3.5 text-sm font-medium text-[var(--color-accent)] transition-colors duration-250 hover:border-[var(--color-accent)] hover:bg-[var(--color-surface)]"
            >
              <span>{hero.secondaryButton}</span>
            </Link>
          </div>

          <div className="hero-animate hero-delay-3 mt-10 flex items-center gap-6 border-t border-[var(--color-border)] pt-6">
            <span className="text-xs uppercase tracking-[0.16em] text-[var(--color-secondary)]">
              {hero.connectLabel}
            </span>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-1.5 text-sm text-[var(--color-accent)] transition-colors duration-200 hover:text-[var(--color-primary)]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Send an email to Prakash Subedi"
              className="inline-flex items-center gap-1.5 text-sm text-[var(--color-accent)] transition-colors duration-200 hover:text-[var(--color-primary)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* Right column: Art-directed editorial portrait composition */}
        <div className="hero-animate hero-delay-2 lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none lg:pl-4">
            {/* Subtle offset geometric backing */}
            <div
              aria-hidden="true"
              className="absolute -right-3 -bottom-3 h-[92%] w-[92%] bg-[var(--color-surface)]"
            />
            <div
              aria-hidden="true"
              className="absolute -left-2 -top-2 h-16 w-16 border-l border-t border-[var(--color-accent)]/35"
            />
            <figure className="relative overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={sitePath(siteConfig.portraitPath)}
                  alt={siteConfig.portraitAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between border-t border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 text-xs tracking-wide text-[var(--color-secondary)]">
                <span className="font-medium text-[var(--color-primary)]">
                  {siteConfig.name}
                </span>
                <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.14em]">
                  <span>{siteConfig.location}</span>
                  <img
                    src={sitePath("/images/nepal-flag.svg")}
                    alt=""
                    aria-hidden="true"
                    className="h-3.5 w-auto -translate-y-px shrink-0"
                  />
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
