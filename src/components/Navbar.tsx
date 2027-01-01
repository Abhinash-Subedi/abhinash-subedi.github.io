"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (!pathname) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E9F0]/15 bg-[var(--color-primary)] text-[var(--color-background)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 font-editorial text-xl font-bold tracking-tight text-[var(--color-background)] transition-opacity duration-200 hover:opacity-85 sm:text-[1.375rem]"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src="/icon.svg"
            alt="Prakash Subedi logo"
            className="h-8 w-8 shrink-0 rounded-sm border border-[#E7E9F0]/25"
          />
          <span>Prakash Subedi&apos;s Blog</span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-semibold transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:bg-[var(--color-surface)] after:transition-transform after:duration-250 ${
                  active
                    ? "font-bold text-[var(--color-background)] after:scale-x-100"
                    : "text-[var(--color-surface)]/80 hover:text-[var(--color-background)] after:scale-x-0 hover:after:scale-x-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-sm border border-[#E7E9F0]/25 p-2 text-[var(--color-background)] transition-colors duration-200 hover:bg-[var(--color-accent)] lg:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="border-t border-[#E7E9F0]/15 bg-[var(--color-primary)] px-6 py-4 lg:hidden"
        >
          <div className="flex flex-col space-y-1.5">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-sm px-3 py-2 text-sm font-semibold transition-colors duration-200 ${
                    active
                      ? "bg-[var(--color-accent)] font-bold text-[var(--color-background)]"
                      : "text-[var(--color-surface)]/85 hover:bg-[var(--color-accent)]/60 hover:text-[var(--color-background)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
