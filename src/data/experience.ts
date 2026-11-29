export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  duration: string;
  location?: string;
  description: string;
  isPlaceholder: boolean;
}

/**
 * Professional & Learning Experience Timeline.
 * Replace these clearly marked placeholder items with your verified roles,
 * internships, research engagements, and community initiatives.
 */
export const experienceHighlights: ExperienceItem[] = [
  {
    id: "exp-1",
    organization: "Organization / Institution (Placeholder)",
    role: "Public Health Role or Fellowship (Placeholder)",
    duration: "Month Year – Present (Placeholder)",
    location: "Nepal",
    description:
      "Placeholder entry: Summarize your primary responsibilities, public health focus areas, and community or research contributions here.",
    isPlaceholder: true,
  },
  {
    id: "exp-2",
    organization: "Research or Program Partner (Placeholder)",
    role: "Research / Program Intern (Placeholder)",
    duration: "Month Year – Month Year (Placeholder)",
    location: "Nepal",
    description:
      "Placeholder entry: Describe your involvement in data collection, program support, literature synthesis, or community outreach activities.",
    isPlaceholder: true,
  },
  {
    id: "exp-3",
    organization: "Youth / Community Initiative (Placeholder)",
    role: "Volunteer / Facilitator (Placeholder)",
    duration: "Month Year – Month Year (Placeholder)",
    location: "Nepal",
    description:
      "Placeholder entry: Highlight facilitation, health education, SRHR awareness, or grassroots collaboration experiences.",
    isPlaceholder: true,
  },
];
