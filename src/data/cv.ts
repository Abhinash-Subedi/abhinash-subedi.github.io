export interface CvProfile {
  summary: string;
  coreCompetencies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  date: string;
  details: string;
}

export interface TrainingItem {
  id: string;
  title: string;
  provider: string;
  year: string;
  date: string;
}
