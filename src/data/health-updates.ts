export type HealthUpdateCategory =
  | "Nepal Health"
  | "Global Health"
  | "Health Policy"
  | "Digital Health"
  | "SRHR"
  | "Research & Evidence";

export interface HealthUpdate {
  id: string;
  headline: string;
  sourceName: string;
  publishedDate: string;
  category: HealthUpdateCategory;
  summary: string;
  sourceUrl: string;
  isPlaceholder: boolean;
}

export const healthUpdateCategories: HealthUpdateCategory[] = [
  "Nepal Health",
  "Global Health",
  "Health Policy",
  "Digital Health",
  "SRHR",
  "Research & Evidence",
];

/**
 * Curated Public Health Updates (News Briefing).
 * IMPORTANT: Entries below are sample placeholders only.
 * Replace each item with real verified summaries and original source links.
 * Do not reproduce full articles—always summarize briefly and link to the original source.
 */
export const healthUpdates: HealthUpdate[] = [
  {
    id: "update-nepal-health-placeholder",
    headline:
      "Sample Briefing: Community & Primary Health Care Developments in Nepal",
    sourceName: "Source Placeholder (e.g., National Health Portal)",
    publishedDate: "Placeholder Date",
    category: "Nepal Health",
    summary:
      "Sample placeholder summary highlighting local health system strengthening, municipal health initiatives, or public health priorities in Nepal. Replace with a concise summary and verified source link.",
    sourceUrl: "https://example.org/nepal-health-source-placeholder",
    isPlaceholder: true,
  },
  {
    id: "update-global-health-placeholder",
    headline:
      "Sample Briefing: Global Disease Prevention & Health Equity Outlook",
    sourceName: "Source Placeholder (e.g., International Health Agency)",
    publishedDate: "Placeholder Date",
    category: "Global Health",
    summary:
      "Sample placeholder summary covering international public health updates, preparedness efforts, or global population health indicators. Replace with a real briefing summary and link.",
    sourceUrl: "https://example.org/global-health-source-placeholder",
    isPlaceholder: true,
  },
  {
    id: "update-health-policy-placeholder",
    headline:
      "Sample Briefing: Universal Health Coverage & Financing Policy Brief",
    sourceName: "Source Placeholder (e.g., Policy Research Institute)",
    publishedDate: "Placeholder Date",
    category: "Health Policy",
    summary:
      "Sample placeholder summary outlining policy dialogues on equitable access, primary care financing, and governance reforms. Replace with actual policy news and attribution.",
    sourceUrl: "https://example.org/health-policy-source-placeholder",
    isPlaceholder: true,
  },
  {
    id: "update-digital-health-placeholder",
    headline:
      "Sample Briefing: Digital Health Governance & Community Information Tools",
    sourceName: "Source Placeholder (e.g., Digital Health Publication)",
    publishedDate: "Placeholder Date",
    category: "Digital Health",
    summary:
      "Sample placeholder summary exploring digital health standards, health information systems, and equitable access to reliable health guidance.",
    sourceUrl: "https://example.org/digital-health-source-placeholder",
    isPlaceholder: true,
  },
  {
    id: "update-srhr-placeholder",
    headline:
      "Sample Briefing: Youth-Friendly Services & Reproductive Health Access",
    sourceName: "Source Placeholder (e.g., SRHR Advocacy Network)",
    publishedDate: "Placeholder Date",
    category: "SRHR",
    summary:
      "Sample placeholder summary capturing developments in sexual and reproductive health education, youth engagement, and rights-based care.",
    sourceUrl: "https://example.org/srhr-source-placeholder",
    isPlaceholder: true,
  },
  {
    id: "update-research-evidence-placeholder",
    headline:
      "Sample Briefing: Emerging Epidemiological Evidence & Field Methodologies",
    sourceName: "Source Placeholder (e.g., Peer-Reviewed Journal)",
    publishedDate: "Placeholder Date",
    category: "Research & Evidence",
    summary:
      "Sample placeholder summary pointing to newly published public health research, systematic reviews, or implementation science findings.",
    sourceUrl: "https://example.org/research-evidence-source-placeholder",
    isPlaceholder: true,
  },
];
