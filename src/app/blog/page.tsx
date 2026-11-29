import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Personal essays, reflections, and articles on public health, community health, research, and digital health literacy by Prakash Subedi.",
};

export default function BlogPage() {
  return (
    <section className="bg-[var(--color-surface)]">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl border-b border-[var(--color-border-strong)] pb-8">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
            Personal Blog · Original Writing
          </p>
          <h1 className="mt-3 font-editorial text-4xl text-[var(--color-primary)] sm:text-5xl">
            Latest Writings
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-secondary)] sm:text-lg">
            Thoughts, experiences, lessons, and ideas from my journey. Sample
            entries below are clearly marked placeholder templates ready for
            your original articles in{" "}
            <code className="rounded-sm bg-[var(--color-background)] px-1.5 py-0.5 text-sm text-[var(--color-primary)]">
              src/data/blog.ts
            </code>
            .
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col border border-[var(--color-border)] bg-[var(--color-background)] transition-colors duration-300 hover:border-[var(--color-accent)]/50"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="block aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-primary)]/5"
              >
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-350 ease-out group-hover:scale-[1.03]"
                />
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-sm bg-[var(--color-surface)] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-accent)]">
                    {post.category}
                  </span>
                  {post.isPlaceholder && (
                    <span className="text-[11px] uppercase tracking-wider text-[var(--color-secondary)]">
                      Placeholder
                    </span>
                  )}
                </div>

                <h2 className="mt-4 font-editorial text-2xl leading-[1.28] text-[var(--color-primary)]">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="transition-colors duration-200 hover:text-[var(--color-accent)]"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-secondary)]">
                  {post.excerpt}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--color-border)] pt-4 text-xs text-[var(--color-secondary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{post.publishedAt}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{post.readingTime}</span>
                  </span>
                </div>

                <div className="mt-4">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="editorial-link group/link text-sm font-medium"
                  >
                    <span>Read Article</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-250 group-hover/link:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
