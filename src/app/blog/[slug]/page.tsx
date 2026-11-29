import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { siteConfig } from "@/data/site";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="bg-[var(--color-background)]">
      {/* Narrow 720px editorial reading column for extended comfort */}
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
            {post.isPlaceholder && (
              <span className="rounded-sm bg-[var(--color-surface)] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-[var(--color-accent)]">
                Sample Placeholder Template
              </span>
            )}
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
              src={post.image}
              alt={post.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Distraction-free, left-aligned long-form reading prose (17-19px, 1.8 line-height) */}
        <div className="mt-12 space-y-10 text-left text-[17px] leading-[1.8] text-[var(--color-primary)] sm:text-[18.5px]">
          {post.sections.map((section, idx) => (
            <section key={idx} className="space-y-5">
              {section.heading && (
                <h2 className="pt-3 font-editorial text-2xl leading-[1.25] text-[var(--color-primary)] sm:text-[1.75rem]">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((paragraph, pIdx) => (
                <p key={pIdx} className="text-[var(--color-primary)]/90">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <footer className="mt-14 border-t border-[var(--color-border)] pt-8">
          <Link href="/blog" className="editorial-link text-sm font-medium">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Explore More Articles</span>
          </Link>
        </footer>
      </div>
    </article>
  );
}
