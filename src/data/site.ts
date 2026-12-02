export interface NavItem {
  label: string;
  href: string;
}

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://abhinash-subedi.github.io";

export const basePath =
  process.env.NODE_ENV === "production"
    ? new URL(siteUrl).pathname.replace(/\/$/, "")
    : "";

export function sitePath(path: string) {
  return `${basePath}${path}`;
}

export const siteConfig = {
  name: "Prakash Subedi",
  tagline: "Public Health | Research | Ideas",
  introStatement:
    "Exploring public health, research, communities, technology, and ideas that matter.",
  domain: "prakash-subedi.com.np",
  url: "https://prakash-subedi.com.np",
  /**
   * Update these contact & social placeholders with your actual details.
   */
  email: "abhinashsubedi@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/prakash-subedi-323528302",
  twitterUrl: "",
  location: "Nepal",
  /**
   * Place your real CV PDF at `public/cv/Prakash-Subedi-CV.pdf`
   * (or update this path to match your filename).
   */
  cvPdfPath: "/cv/Prakash-Subedi-CV.pdf",
  portraitPath: "/images/profile_image.jpg",
  portraitAlt: "Portrait of Prakash Subedi",
  footerNote: "Designed as a space for learning, sharing, and connecting.",
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Health Updates", href: "/health-updates" },
  { label: "CV", href: "/cv" },
  { label: "Contact", href: "/contact" },
];

