import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig, sitePath } from "@/data/site";
import { InterestsSection } from "@/components/InterestsSection";
import { ExperienceSection } from "@/components/ExperienceSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Prakash Subedi — background in health and public health in Nepal, areas of interest, and professional perspective.",
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-[var(--color-border)] bg-[var(--color-background)]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
                About
              </p>
              <h1 className="mt-3 font-editorial text-4xl leading-tight text-[var(--color-primary)] sm:text-5xl">
                A little about me.
              </h1>

              <div className="mt-8 space-y-6 readable-text text-[17px] text-[var(--color-primary)]/90">
                <p>
                  I am Prakash Subedi, from Nepal, with a background in health
                  and public health. I created{" "}
                  <span className="font-medium text-[var(--color-primary)]">
                    {siteConfig.domain}
                  </span>{" "}
                  as a personal space to document my learning, share reflections,
                  showcase projects, and follow meaningful developments in
                  public health.
                </p>
                <p className="text-[var(--color-secondary)]">
                  My core interests span public health practice, research,
                  health systems, health promotion, digital health, sexual and
                  reproductive health and rights (SRHR), and community
                  engagement. I care deeply about approaches that connect
                  rigorous evidence with everyday community realities.
                </p>
                <p className="text-[var(--color-secondary)]">
                  As a lifelong learner, I value collaboration across
                  disciplines—bringing together epidemiology, health education,
                  communication, and technology to support equitable and
                  people-centered health initiatives.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/portfolio"
                  className="group inline-flex items-center gap-2 rounded-sm bg-[var(--color-primary)] px-6 py-3 text-sm font-medium text-[var(--color-background)] transition-colors duration-250 hover:bg-[var(--color-accent)]"
                >
                  <span>Explore Portfolio</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/cv"
                  className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-accent)]/35 bg-transparent px-6 py-3 text-sm font-medium text-[var(--color-accent)] transition-colors duration-250 hover:border-[var(--color-accent)] hover:bg-[var(--color-surface)]"
                >
                  <span>View My CV</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -right-3 -bottom-3 h-[92%] w-[92%] bg-[var(--color-surface)]"
                />
                <div className="relative overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
                  <div className="aspect-[4/5] w-full">
                    <img
                      src={sitePath(siteConfig.portraitPath)}
                      alt={siteConfig.portraitAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="border-t border-[var(--color-border)] bg-[var(--color-background)] px-5 py-4 text-xs tracking-wide text-[var(--color-secondary)]">
                    {siteConfig.name} · {siteConfig.tagline}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <InterestsSection />
      <ExperienceSection />
    </>
  );
}
