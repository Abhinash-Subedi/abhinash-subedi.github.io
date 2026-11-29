import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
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
              01 · Introduction
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-editorial text-4xl leading-[1.15] text-[var(--color-primary)] sm:text-[2.625rem]"
            >
              A little about me.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <blockquote className="border-l-2 border-[var(--color-accent)] pl-5 font-editorial text-xl leading-snug text-[var(--color-primary)] sm:text-2xl">
              &ldquo;Exploring public health, research, communities, technology,
              and ideas that matter.&rdquo;
            </blockquote>

            <div className="mt-7 space-y-5 text-base leading-[1.78] text-[var(--color-primary)]/90 sm:text-[1.0625rem]">
              <p>
                I am from Nepal and have a background in health and public
                health. My work and curiosity center on how evidence, community
                perspectives, and thoughtful systems come together to support
                healthier lives.
              </p>
              <p className="text-[var(--color-secondary)]">
                I am particularly interested in public health practice,
                research, health systems, health promotion, digital health,
                sexual and reproductive health, and community engagement.
                Whether through research inquiry, collaborative initiatives, or
                reflective writing, I aim to stay grounded in continuous
                learning and meaningful impact.
              </p>
            </div>

            <div className="mt-9">
              <Link href="/about" className="editorial-link group text-sm font-medium">
                <span>More About Me</span>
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
