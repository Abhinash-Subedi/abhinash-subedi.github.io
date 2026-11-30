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
                  I am from Nepal, with a background in healthcare and an interest in understanding health
                  beyond the clinical setting. i began my professional journey as a Health Assistant, working 
                  in a community-level health services, where i gained experience in healthcare delivery, 
                  health education and working communities.
                  Over time, my interest expanded towards public health, particularly health research, health systems,
                  health promotion and the use of technology in healthcare. I am especially interested in digital health 
                  and how digital tools, information and innovation can contribute to more accessible, informed and 
                  effective health services.
                  I am currently pursuing my Bachelor's degree in Public health at the Institute of Medicine, Tribhuvan 
                  University. Alongside my studies, I continue to explore interests through research, professional 
                  experiences and learning.
                  Outside my formal studies and work, i enjoy exploring new ideas, writing and documenting experiences that
                  shape my perspective.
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
