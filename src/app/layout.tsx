import type { Metadata } from "next";
import {
  DM_Serif_Display,
  Inter,
  Noto_Sans_Devanagari,
  Noto_Serif_Devanagari,
} from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-dm-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const devanagariSerif = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: "variable",
  variable: "--font-devanagari-serif",
  display: "swap",
});

const devanagariSans = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: "variable",
  variable: "--font-devanagari-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.introStatement,
  keywords: [
    "Prakash Subedi",
    "Public Health",
    "Nepal Public Health",
    "Research",
    "SRHR",
    "Digital Health",
    "Health Promotion",
    "Community Health",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.introStatement,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.introStatement,
  },
  alternates: {
    canonical: siteConfig.url,
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${inter.variable} ${devanagariSerif.variable} ${devanagariSans.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[var(--color-background)] text-[var(--color-primary)] font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-[var(--color-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--color-background)]"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="page-fade flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
