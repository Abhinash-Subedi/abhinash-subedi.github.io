import Link from "next/link";
import { ArrowRight, Download, FileText } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function CvSection() {
  return (
    <section
      id="cv"
      aria-labelledby="cv-heading"
      className="bg-[var(--color-accent)] text-[var(--color-background)]"
    >
      <Reveal className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-10 border border-[#E7E9F0]/25 bg-[var(--color-primary)]/40 p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-surface)]">
              07 · Curriculum Vitae
            </p>
            <h2
              id="cv-heading"
              className="mt-3 font-editorial text-3xl leading-[1.15] text-[var(--color-background)] sm:text-[2.5rem]"
            >
              Want to know more about my professional journey?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-surface)]/90">
              Explore my education, professional experience, skills, training,
              and achievements.
            </p>
            <p className="mt-3 text-xs text-[var(--color-surface)]/75">
              Replace{" "}
              <code className="rounded-sm bg-[#E7E9F0]/15 px-1.5 py-0.5 text-[var(--color-background)]">
                public{siteConfig.cvPdfPath}
              </code>{" "}
              with your final CV PDF file.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 lg:shrink-0">
            <Link
              href="/cv"
              className="group inline-flex items-center gap-2 rounded-sm border border-[#E7E9F0]/45 bg-transparent px-5 py-3 text-sm font-medium text-[var(--color-background)] transition-colors duration-250 hover:border-[var(--color-background)] hover:bg-[#FEFEFE]/10"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>View My CV</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-250 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <a
              href={siteConfig.cvPdfPath}
              download
              className="inline-flex items-center gap-2 rounded-sm bg-[var(--color-background)] px-5 py-3 text-sm font-medium text-[var(--color-primary)] transition-colors duration-250 hover:bg-[var(--color-surface)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF CV</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
