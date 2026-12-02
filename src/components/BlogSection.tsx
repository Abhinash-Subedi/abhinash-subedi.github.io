import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { getBlogPosts } from "@/data/blog";
import { sitePath } from "@/data/site";
import { Reveal } from "@/components/Reveal";

interface BlogSectionProps {
  showViewAll?: boolean;
}

export function BlogSection({ showViewAll = true }: BlogSectionProps) {
  const posts = getBlogPosts();
  const featured = posts[0];
  const supporting = posts.slice(1, 3);

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="border-b border-[var(--color-border)] bg-[var(--color-surface)]"
    >
      <Reveal className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-border-strong)] pb-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
              04 · Personal Blog · Original Writing
            </p>
            <h2
              id="blog-heading"
              className="mt-3 font-editorial text-4xl leading-[1.15] text-[var(--color-primary)] sm:text-[2.625rem]"
            >
              Latest Writings
            </h2>
            <p className="mt-3 readable-text text-base text-[var(--color-secondary)]">
              Thoughts, experiences, lessons, and ideas from my journey.
            </p>
          </div>

          {showViewAll && (
            <Link
              href="/blog"
              className="group inline-flex shrink-0 items-center gap-2 rounded-sm bg-[var(--color-primary)] px-5 py-2.5 text-sm font-medium text-[var(--color-background)] transition-colors duration-250 hover:bg-[var(--color-accent)]"
            >
              <span>View All Articles</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>

        {/* Editorial magazine layout: white cards on light blue-gray background */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {featured && (
            <article className="group flex flex-col border border-[var(--color-border)] bg-[var(--color-background)] transition-colors duration-300 hover:border-[var(--color-accent)]/50 lg:col-span-7">
              <Link
                href={`/blog/${featured.slug}`}
                className="block aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-primary)]/5"
              >
                <img
                  src={sitePath(featured.image)}
                  alt={featured.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-350 ease-out group-hover:scale-[1.03]"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-block rounded-sm bg-[var(--color-surface)] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--color-accent)]">
                      {featured.category}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[var(--color-secondary)]">
                      {featured.language === "ne" ? "नेपाली" : "English"}
                    </span>
                  </div>

                  <h3 className="mt-4 font-editorial text-2xl leading-[1.22] text-[var(--color-primary)] sm:text-[1.875rem]">
                    <Link
                      href={`/blog/${featured.slug}`}
                      className="transition-colors duration-200 hover:text-[var(--color-accent)]"
                    >
                      {featured.title}
                    </Link>
                  </h3>

                  <p className="mt-4 text-left text-base leading-[1.75] text-[var(--color-secondary)]">
                    {featured.excerpt}
                  </p>
                </div>

                <div className="mt-7 border-t border-[var(--color-border)] pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--color-secondary)]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{featured.publishedAt}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{featured.readingTime}</span>
                      </span>
                    </div>

                    <Link
                      href={`/blog/${featured.slug}`}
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
              </div>
            </article>
          )}

          {/* Two supporting white article cards */}
          <div className="flex flex-col gap-8 lg:col-span-5">
            {supporting.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-1 flex-col border border-[var(--color-border)] bg-[var(--color-background)] transition-colors duration-300 hover:border-[var(--color-accent)]/50"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="block aspect-[16/9] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-primary)]/5"
                >
                  <img
                    src={sitePath(post.image)}
                    alt={post.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-350 ease-out group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-block rounded-sm bg-[var(--color-surface)] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-accent)]">
                        {post.category}
                      </span>
                      <span className="text-[11px] uppercase tracking-wider text-[var(--color-secondary)]">
                        {post.language === "ne" ? "नेपाली" : "English"}
                      </span>
                    </div>

                    <h3 className="mt-3 font-editorial text-[1.375rem] leading-[1.28] text-[var(--color-primary)]">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="transition-colors duration-200 hover:text-[var(--color-accent)]"
                      >
                        {post.title}
                      </Link>
                    </h3>

                    <p className="mt-2.5 text-left text-sm leading-relaxed text-[var(--color-secondary)]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
                    <div className="flex items-center gap-4 text-xs text-[var(--color-secondary)]">
                      <span>{post.publishedAt}</span>
                      <span>{post.readingTime}</span>
                    </div>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="editorial-link group/link text-xs font-medium uppercase tracking-[0.12em]"
                    >
                      <span>Read</span>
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
      </Reveal>
    </section>
  );
}
