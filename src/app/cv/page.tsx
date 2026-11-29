import type { Metadata } from "next";
import { Download } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cvProfile, educationItems, trainingItems } from "@/data/cv";
import { experienceHighlights } from "@/data/experience";

export const metadata: Metadata = {
  title: "CV",
  description:
    "Curriculum Vitae of Prakash Subedi — background, education, experience highlights, competencies, and training.",
};

export default function CvPage() {
  return (
    <section className="bg-[var(--color-background)]">
      <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-6 border-b-2 border-[var(--color-primary)] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
              Curriculum Vitae
            </p>
            <h1 className="mt-3 font-editorial text-4xl text-[var(--color-primary)] sm:text-5xl">
              {siteConfig.name}
            </h1>
            <p className="mt-2 text-base text-[var(--color-secondary)]">
              {siteConfig.tagline} · {siteConfig.location}
            </p>
          </div>

          <a
            href={siteConfig.cvPdfPath}
            download
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-[var(--color-primary)] px-5 py-3 text-sm font-medium text-[var(--color-background)] transition-colors duration-250 hover:bg-[var(--color-accent)]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download PDF CV</span>
          </a>
        </div>

        <p className="mt-6 border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-4 py-3 text-xs leading-relaxed text-[var(--color-secondary)]">
          Note: Education, experience, and training entries below use clearly
          marked placeholders. Update{" "}
          <code className="rounded-sm bg-[var(--color-surface)] px-1.5 py-0.5 text-[var(--color-primary)]">
            src/data/cv.ts
          </code>{" "}
          and{" "}
          <code className="rounded-sm bg-[var(--color-surface)] px-1.5 py-0.5 text-[var(--color-primary)]">
            src/data/experience.ts
          </code>{" "}
          and replace{" "}
          <code className="rounded-sm bg-[var(--color-surface)] px-1.5 py-0.5 text-[var(--color-primary)]">
            public{siteConfig.cvPdfPath}
          </code>{" "}
          with your official PDF.
        </p>

        <div className="mt-12 space-y-12">
          {/* Profile Summary */}
          <section aria-labelledby="cv-summary-heading">
            <h2
              id="cv-summary-heading"
              className="font-editorial text-2xl text-[var(--color-primary)]"
            >
              Profile
            </h2>
            <p className="mt-3 text-[17px] leading-[1.78] text-[var(--color-secondary)]">
              {cvProfile.summary}
            </p>
          </section>

          {/* Experience */}
          <section
            aria-labelledby="cv-experience-heading"
            className="border-t border-[var(--color-border)] pt-10"
          >
            <h2
              id="cv-experience-heading"
              className="font-editorial text-2xl text-[var(--color-primary)]"
            >
              Experience
            </h2>
            <div className="mt-6 space-y-6">
              {experienceHighlights.map((item) => (
                <div
                  key={item.id}
                  className="border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-xl text-[var(--color-primary)]">
                      {item.role}
                    </h3>
                    <span className="text-xs font-medium text-[var(--color-accent)]">
                      {item.duration}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[var(--color-secondary)]">
                    {item.organization}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                  <p className="mt-3 text-sm leading-[1.7] text-[var(--color-secondary)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section
            aria-labelledby="cv-education-heading"
            className="border-t border-[var(--color-border)] pt-10"
          >
            <h2
              id="cv-education-heading"
              className="font-editorial text-2xl text-[var(--color-primary)]"
            >
              Education
            </h2>
            <div className="mt-6 space-y-5">
              {educationItems.map((edu) => (
                <div
                  key={edu.id}
                  className="border border-[var(--color-border)] bg-[var(--color-background)] p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-xl text-[var(--color-primary)]">
                      {edu.degree}
                    </h3>
                    <span className="text-xs font-medium text-[var(--color-accent)]">
                      {edu.duration}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[var(--color-secondary)]">
                    {edu.institution}
                  </p>
                  <p className="mt-3 text-sm leading-[1.7] text-[var(--color-secondary)]">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Areas of Focus & Skills */}
          <section
            aria-labelledby="cv-skills-heading"
            className="border-t border-[var(--color-border)] pt-10"
          >
            <h2
              id="cv-skills-heading"
              className="font-editorial text-2xl text-[var(--color-primary)]"
            >
              Focus Areas &amp; Skills
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {cvProfile.coreCompetencies.map((skill) => (
                <li
                  key={skill}
                  className="border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-4 py-3 text-sm text-[var(--color-primary)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </section>

          {/* Training */}
          <section
            aria-labelledby="cv-training-heading"
            className="border-t border-[var(--color-border)] pt-10"
          >
            <h2
              id="cv-training-heading"
              className="font-editorial text-2xl text-[var(--color-primary)]"
            >
              Training &amp; Workshops
            </h2>
            <div className="mt-5 divide-y divide-[var(--color-border)] border border-[var(--color-border)] bg-[var(--color-background)]">
              {trainingItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-medium text-[var(--color-primary)]">
                      {item.title}
                    </p>
                    <p className="text-xs text-[var(--color-secondary)]">
                      {item.provider}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[var(--color-accent)]">
                    {item.year}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
