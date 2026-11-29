export interface NavItem {
  label: string;
  href: string;
}

export interface InterestArea {
  id: string;
  title: string;
  description: string;
  iconName: "heart-pulse" | "bar-chart-3" | "megaphone" | "laptop";
}

export const siteConfig = {
  name: "Prakash Subedi",
  tagline: "Public Health | Research | Ideas",
  introStatement:
    "Exploring public health, research, communities, technology, and ideas that matter.",
  domain: "prakashsubediblog.com",
  url: "https://prakashsubediblog.com",
  /**
   * Update these contact & social placeholders with your actual details.
   */
  email: "contact@prakashsubediblog.com",
  linkedinUrl: "https://www.linkedin.com/in/prakash-subedi-placeholder",
  twitterUrl: "",
  location: "Nepal",
  /**
   * Place your real CV PDF at `public/cv/Prakash-Subedi-CV.pdf`
   * (or update this path to match your filename).
   */
  cvPdfPath: "/cv/Prakash-Subedi-CV.pdf",
  portraitPath: "/images/portrait-placeholder.svg",
  portraitAlt: "Portrait placeholder for Prakash Subedi",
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

export const interestAreas: InterestArea[] = [
  {
    id: "public-health",
    title: "Public Health",
    description:
      "Health promotion, community health, health systems, policies, and population health.",
    iconName: "heart-pulse",
  },
  {
    id: "research-data",
    title: "Research & Data",
    description:
      "Research methods, epidemiology, data management, analysis, and evidence-based practice.",
    iconName: "bar-chart-3",
  },
  {
    id: "srhr-advocacy",
    title: "SRHR & Advocacy",
    description:
      "Sexual and reproductive health and rights, youth engagement, health education, and advocacy.",
    iconName: "megaphone",
  },
  {
    id: "writing-technology",
    title: "Writing & Technology",
    description:
      "Writing, digital health, technology, learning, and exploring new ideas.",
    iconName: "laptop",
  },
];
