import Link from "next/link";
import { Linkedin, Mail } from "lucide-react";
import { navItems, siteConfig } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-primary)] text-[var(--color-background)]">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <Link
              href="/"
              className="font-editorial text-2xl text-[var(--color-background)] transition-opacity duration-200 hover:opacity-85"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-2 text-sm font-medium tracking-wide text-[var(--color-surface)]">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-surface)]/75">
              {siteConfig.footerNote}
            </p>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:gap-14">
            <nav aria-label="Footer Navigation">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-surface)]/65">
                Navigation
              </p>
              <ul className="mt-3.5 grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[var(--color-surface)]/90 transition-colors duration-200 hover:text-[var(--color-background)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-surface)]/65">
                Connect
              </p>
              <ul className="mt-3.5 space-y-2.5 text-sm">
                <li>
                  <a
                    href={siteConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[var(--color-surface)]/90 transition-colors duration-200 hover:text-[var(--color-background)]"
                  >
                    <Linkedin className="h-4 w-4 text-[var(--color-surface)]" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-2 text-[var(--color-surface)]/90 transition-colors duration-200 hover:text-[var(--color-background)]"
                  >
                    <Mail className="h-4 w-4 text-[var(--color-surface)]" aria-hidden="true" />
                    <span>{siteConfig.email}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#E7E9F0]/15 pt-6 text-xs text-[var(--color-surface)]/70 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.domain}</p>
        </div>
      </div>
    </footer>
  );
}
