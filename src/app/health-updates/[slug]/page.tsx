import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, ExternalLink } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getHealthUpdate, getHealthUpdates } from "@/data/health-update-posts";
import { siteConfig, sitePath } from "@/data/site";

interface HealthUpdatePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return getHealthUpdates().map((update) => ({ slug: update.id }));
}

export async function generateMetadata({
  params,
}: HealthUpdatePageProps): Promise<Metadata> {
  const { slug } = await params;
  const update = getHealthUpdate(slug);
  if (!update) return { title: "Update Not Found" };

  const siteUrl = siteConfig.url.replace(/\/$/, "");
  const pageUrl = `${siteUrl}/health-updates/${slug}`;
  const imageUrl = update.image
    ? /^https?:\/\//.test(update.image)
      ? update.image
      : `${siteUrl}/${update.image.replace(/^\//, "")}`
    : undefined;

  return {
    title: update.headline,
    description: update.summary,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "article",
      title: update.headline,
      description: update.summary,
      url: pageUrl,
      siteName: siteConfig.name,
      publishedTime: update.date,
      section: update.category,
      ...(imageUrl
        ? {
            images: [
              {
                url: imageUrl,
                alt: update.imageAlt ?? update.headline,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title: update.headline,
      description: update.summary,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}

export default async function HealthUpdateDetailPage({
  params,
}: HealthUpdatePageProps) {
  const { slug } = await params;
  const update = getHealthUpdate(slug);
  if (!update) notFound();

  return (
    <article className="bg-[var(--color-background)]">
      <div className="mx-auto max-w-[720px] px-6 py-16 sm:px-8 sm:py-24">
        <Link
          href="/health-updates"
          className="editorial-link text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Health Updates</span>
        </Link>

        <header className="mt-8 border-b border-[var(--color-border)] pb-8">
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
            {update.category}
          </span>

          <h1 className="mt-4 font-editorial text-4xl leading-[1.14] text-[var(--color-primary)] sm:text-[2.5rem]">
            {update.headline}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--color-secondary)] sm:text-sm">
            <span className="font-medium text-[var(--color-primary)]/85">
              Source: {update.sourceName}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{update.publishedDate}</span>
            </span>
          </div>

          <div className="mt-6">
            <a
              href={update.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-accent)] px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-accent)] transition-colors duration-250 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-background)]"
            >
              <span>Read Original Source</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </header>

        {update.image && (
          <div className="mt-9 overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
            <div className="aspect-[16/10] w-full">
              <img
                src={sitePath(update.image)}
                alt={update.imageAlt ?? update.headline}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        )}

        <p className="mt-8 border-l-2 border-[var(--color-accent)] bg-[var(--color-surface)] px-5 py-4 text-base leading-relaxed text-[var(--color-primary)]/90">
          {update.summary}
        </p>

        {update.content && (
          <div className="mt-10 text-left text-[17px] leading-[1.85] text-[var(--color-primary)] sm:text-[18px]">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h2: ({ children }) => (
                  <h2 className="mt-10 pt-2 font-editorial text-2xl leading-[1.25] text-[var(--color-primary)] sm:text-[1.75rem]">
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
                  const external =
                    typeof href === "string" && /^https?:\/\//.test(href);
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
                img: ({ src, alt }) => {
                  if (typeof src !== "string") return null;
                  const resolvedSrc = /^https?:\/\//.test(src)
                    ? src
                    : sitePath(src);
                  return (
                    <figure className="my-8 overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)]">
                      <img
                        src={resolvedSrc}
                        alt={alt ?? ""}
                        className="w-full object-cover"
                      />
                      {alt && (
                        <figcaption className="border-t border-[var(--color-border)] px-4 py-2 text-xs text-[var(--color-secondary)]">
                          {alt}
                        </figcaption>
                      )}
                    </figure>
                  );
                },
                table: ({ children }) => (
                  <div className="mt-6 overflow-x-auto border border-[var(--color-border)]">
                    <table className="w-full border-collapse text-left text-sm">
                      {children}
                    </table>
                  </div>
                ),
                th: ({ children }) => (
                  <th className="border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 font-medium">
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td className="border-b border-[var(--color-border)] px-4 py-2.5">
                    {children}
                  </td>
                ),
              }}
            >
              {update.content}
            </ReactMarkdown>
          </div>
        )}

        <footer className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-8">
          <Link
            href="/health-updates"
            className="editorial-link text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Health Updates</span>
          </Link>

          <a
            href={update.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-sm font-medium"
          >
            <span>Read Original Source</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </article>
  );
}
