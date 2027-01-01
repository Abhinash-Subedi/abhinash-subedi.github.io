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
  date: string;
  category: HealthUpdateCategory;
  summary: string;
  sourceUrl: string;
  isPlaceholder: boolean;
  image?: string;
  imageAlt?: string;
  content: string;
  hasFullBrief: boolean;
}

export const healthUpdateCategories: HealthUpdateCategory[] = [
  "Nepal Health",
  "Global Health",
  "Health Policy",
  "Digital Health",
  "SRHR",
  "Research & Evidence",
];
