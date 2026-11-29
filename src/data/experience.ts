export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  duration: string;
  date: string;
  location?: string;
  description: string;
  isPlaceholder: boolean;
}
