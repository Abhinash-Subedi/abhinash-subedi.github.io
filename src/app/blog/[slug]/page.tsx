import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getBlogPost, getBlogPosts } from "@/data/blog";
import { siteConfig, sitePath } from "@/data/site";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Article Not Found" };

  const siteUrl = siteConfig.url.replace(/\/$/, "");
  const pageUrl = `${siteUrl}/blog/${slug}`;
  const shareImage = post.socialImage || post.image;
  const imageUrl = /^https?:\/\//.test(shareImage)
    ? shareImage
    : `${siteUrl}/${shareImage.replace(/^\//, "")}`;

  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: siteConfig.name }],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: pageUrl,
      siteName: siteConfig.name,
      locale: post.language === "ne" ? "ne_NP" : "en_US",
      publishedTime: post.date,
      authors: [siteConfig.name],
      section: post.category,
      images: [
        {
          url: imageUrl,
          alt: post.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [imageUrl],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const relatedPosts = getBlogPosts()
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <article className="bg-[var(--color-background)]" lang={post.language}>
      <div className="mx-auto max-w-[720px] px-6 py-16 sm:px-8 sm:py-24">
        <Link href="/blog" className="editorial-link text-sm font-medium">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to All Articles</span>
        </Link>

        <header className="mt-8 border-b border-[var(--color-border)] pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
              {post.category}
            </span>
            <span className="rounded-sm bg-[var(--color-surface)] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-[var(--color-accent)]">
              {post.language === "ne" ? "नेपाली" : "English"}
            </span>
          </div>

          <h1 className="mt-5 font-editorial text-4xl leading-[1.14] text-[var(--color-primary)] sm:text-[2.75rem]">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--color-secondary)] sm:text-sm">
            <span className="font-medium text-[var(--color-primary)]/85">
              By {siteConfig.name}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{post.publishedAt}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{post.readingTime}</span>
            </span>
          </div>
        </header>

        <div className="mt-9 overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="aspect-[16/10] w-full">
            <img
              src={sitePath(post.image)}
              alt={post.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-12 text-left text-[17px] leading-[1.85] text-[var(--color-primary)] sm:text-[18.5px]">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h2: ({ children }) => (
                <h2 className="mt-10 pt-3 font-editorial text-2xl leading-[1.25] text-[var(--color-primary)] sm:text-[1.75rem]">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="mt-8 font-editorial text-xl leading-[1.3] text-[var(--color-primary)]">
                  {children}
                </h3>
              ),
              p: ({ children }) => (
                <p className="mt-5 text-[var(--color-primary)]/90">
                  {children}
                </p>
              ),
              ul: ({ children }) => (
                <ul className="mt-5 list-disc space-y-2 pl-6 text-[var(--color-primary)]/90">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="mt-5 list-decimal space-y-2 pl-6 text-[var(--color-primary)]/90">
                  {children}
                </ol>
              ),
              li: ({ children }) => <li className="pl-1">{children}</li>,
              a: ({ href, children }) => {
                const external = typeof href === "string" && /^https?:\/\//.test(href);
                return (
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="text-[var(--color-accent)] underline decoration-[var(--color-border-strong)] underline-offset-4 hover:decoration-[var(--color-accent)]"
                  >
                    {children}
                  </a>
                );
              },
              blockquote: ({ children }) => (
                <blockquote className="mt-6 border-l-2 border-[var(--color-accent)] pl-5 text-[var(--color-secondary)]">
                  {children}
                </blockquote>
              ),
              strong: ({ children }) => (
                <strong className="font-semibold text-[var(--color-primary)]">
                  {children}
                </strong>
              ),
              table: ({ children }) => (
                <div className="mt-6 overflow-x-auto border border-[var(--color-border)]">
                  <table className="w-full border-collapse text-left text-sm">
                    {children}
                  </table>
                </div>
              ),
              th: ({ children }) => (
                <th className="border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 font-medium">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="border-b border-[var(--color-border)] px-4 py-2">
                  {children}
                </td>
              ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        <footer className="mt-14 border-t border-[var(--color-border)] pt-8">
          <Link href="/blog" className="editorial-link text-sm font-medium">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Explore More Articles</span>
          </Link>
        </footer>
      </div>

      {relatedPosts.length > 0 && (
        <section
          aria-labelledby="related-posts-heading"
          className="border-t border-[var(--color-border)] bg-[var(--color-surface)]"
        >
          <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border-strong)] pb-8 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
                  Keep Reading
                </p>
                <h2
                  id="related-posts-heading"
                  className="mt-3 font-editorial text-3xl leading-[1.15] text-[var(--color-primary)] sm:text-[2.25rem]"
                >
                  More from the blog
                </h2>
              </div>
              <Link
                href="/blog"
                className="editorial-link group shrink-0 text-sm font-medium"
              >
                <span>View All Articles</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((related) => (
                <article
                  key={related.slug}
                  className="group flex flex-col overflow-hidden border border-[var(--color-border)] bg-[var(--color-background)] transition-colors duration-300 hover:border-[var(--color-accent)]/50"
                >
                  <Link
                    href={`/blog/${related.slug}`}
                    className="block aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-primary)]/5"
                  >
                    <img
                      src={sitePath(related.image)}
                      alt={related.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-350 ease-out group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em]">
                      <span className="font-medium text-[var(--color-accent)]">
                        {related.category}
                      </span>
                      <span className="text-[var(--color-secondary)]">
                        {related.publishedAt}
                      </span>
                    </div>

                    <h3 className="mt-3 font-editorial text-xl leading-snug text-[var(--color-primary)]">
                      <Link
                        href={`/blog/${related.slug}`}
                        className="transition-colors duration-200 hover:text-[var(--color-accent)]"
                      >
                        {related.title}
                      </Link>
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-secondary)]">
                      {related.excerpt}
                    </p>

                    <div className="mt-5 border-t border-[var(--color-border)] pt-4">
                      <Link
                        href={`/blog/${related.slug}`}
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
      )}
    </article>
  );
}
