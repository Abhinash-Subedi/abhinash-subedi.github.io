export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  details: string;
  isPlaceholder: boolean;
}

export interface TrainingItem {
  id: string;
  title: string;
  provider: string;
  year: string;
  isPlaceholder: boolean;
}

export const cvProfile = {
  summary:
    "Public health professional, researcher, and lifelong learner from Nepal with a background in health and public health. Focused on public health practice, research, health systems, health promotion, digital health, sexual and reproductive health and rights (SRHR), and community engagement.",
  coreCompetencies: [
    "Public Health Practice & Health Promotion",
    "Community Engagement & Participatory Outreach",
    "Research Methods & Literature Synthesis",
    "Data Management & Evidence-Based Practice",
    "Sexual & Reproductive Health and Rights (SRHR)",
    "Digital Health & Health Literacy",
    "Workshop Facilitation & Health Communication",
    "Editorial & Reflective Writing",
  ],
};

export const educationItems: EducationItem[] = [
  {
    id: "edu-1",
    degree: "Degree / Academic Qualification (Placeholder)",
    institution: "University / Institution Name (Placeholder)",
    duration: "Year – Year (Placeholder)",
    details:
      "Add your actual degree title, institution, academic focus, or thesis topic here.",
    isPlaceholder: true,
  },
  {
    id: "edu-2",
    degree: "Additional Academic Qualification (Placeholder)",
    institution: "Institution Name (Placeholder)",
    duration: "Year – Year (Placeholder)",
    details:
      "Add earlier relevant education or remove this entry if not needed.",
    isPlaceholder: true,
  },
];

export const trainingItems: TrainingItem[] = [
  {
    id: "trn-1",
    title: "Training, Workshop, or Certification Title (Placeholder)",
    provider: "Issuing Organization (Placeholder)",
    year: "Year (Placeholder)",
    isPlaceholder: true,
  },
  {
    id: "trn-2",
    title: "Research Methods or Data Analysis Workshop (Placeholder)",
    provider: "Issuing Organization (Placeholder)",
    year: "Year (Placeholder)",
    isPlaceholder: true,
  },
];
