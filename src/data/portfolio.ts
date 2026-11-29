export interface PortfolioProject {
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  timeframe: string;
  isPlaceholder: boolean;
  overview: string;
  keyElements: string[];
}

/**
 * Portfolio & Selected Work items.
 * Add new projects to this array to expand both the homepage grid and /portfolio page.
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "public-health-research",
    title: "Public Health Research",
    category: "Research & Evidence",
    description:
      "Placeholder for research inquiries, study design, literature reviews, and evidence synthesis in population and community health.",
    image: "/images/portfolio-research.svg",
    imageAlt: "Editorial illustration placeholder for Public Health Research",
    timeframe: "Placeholder · Update Date",
    isPlaceholder: true,
    overview:
      "Replace this placeholder with details of a specific research project, thesis work, or literature synthesis — including study setting, research question, methodology, and key findings.",
    keyElements: [
      "Research question and public health rationale (add specifics)",
      "Study design, sampling, or literature review approach",
      "Key takeaways and implications for practice",
    ],
  },
  {
    slug: "internship-program-experiences",
    title: "Internship & Program Experiences",
    category: "Field & Program Work",
    description:
      "Placeholder for applied public health placements, program coordination support, monitoring, and field learning experiences.",
    image: "/images/portfolio-program.svg",
    imageAlt:
      "Editorial illustration placeholder for Internship and Program Experiences",
    timeframe: "Placeholder · Update Date",
    isPlaceholder: true,
    overview:
      "Replace this placeholder with reflections and deliverables from an internship or program placement — highlighting team collaboration, implementation workflows, and lessons learned.",
    keyElements: [
      "Organization context and program focus area",
      "Contributions to planning, reporting, or field coordination",
      "Practical insights gained from implementation",
    ],
  },
  {
    slug: "community-health-activities",
    title: "Community Health Activities",
    category: "Community Engagement",
    description:
      "Placeholder for grassroots outreach, community dialogues, participatory health education, and local awareness initiatives.",
    image: "/images/portfolio-community.svg",
    imageAlt:
      "Editorial illustration placeholder for Community Health Activities",
    timeframe: "Placeholder · Update Date",
    isPlaceholder: true,
    overview:
      "Replace this placeholder with community-level health activities — documenting how communities were engaged, the topics addressed, and outcomes observed.",
    keyElements: [
      "Community context and local health priorities",
      "Participatory engagement methods and outreach format",
      "Community feedback and follow-up reflections",
    ],
  },
  {
    slug: "health-advocacy-campaigns",
    title: "Health Advocacy & Campaigns",
    category: "SRHR & Advocacy",
    description:
      "Placeholder for youth engagement, sexual and reproductive health awareness, stigma reduction, and public health communication campaigns.",
    image: "/images/portfolio-advocacy.svg",
    imageAlt:
      "Editorial illustration placeholder for Health Advocacy and Campaigns",
    timeframe: "Placeholder · Update Date",
    isPlaceholder: true,
    overview:
      "Replace this placeholder with advocacy campaigns or awareness efforts — outlining key messages, audience focus, and communication materials.",
    keyElements: [
      "Advocacy objective and priority audience",
      "Campaign messaging and educational resources",
      "Reach, dialogue, and collaborative partnerships",
    ],
  },
  {
    slug: "training-facilitation",
    title: "Training & Facilitation",
    category: "Capacity Building",
    description:
      "Placeholder for workshops, peer learning sessions, curriculum facilitation, and interactive health education modules.",
    image: "/images/portfolio-training.svg",
    imageAlt: "Editorial illustration placeholder for Training and Facilitation",
    timeframe: "Placeholder · Update Date",
    isPlaceholder: true,
    overview:
      "Replace this placeholder with workshops or training sessions facilitated — including participant groups, learning objectives, and facilitation tools.",
    keyElements: [
      "Session objectives and participant profile",
      "Interactive facilitation structure and materials",
      "Participant reflections and learning outcomes",
    ],
  },
  {
    slug: "data-digital-projects",
    title: "Data & Digital Projects",
    category: "Digital Health & Data",
    description:
      "Placeholder for health data management, visualization workflows, digital literacy resources, and technology-enabled public health tools.",
    image: "/images/portfolio-digital.svg",
    imageAlt: "Editorial illustration placeholder for Data and Digital Projects",
    timeframe: "Placeholder · Update Date",
    isPlaceholder: true,
    overview:
      "Replace this placeholder with data analysis, visualization, or digital health projects — describing tools used, data workflows, and practical value.",
    keyElements: [
      "Problem statement and digital or data approach",
      "Tools, workflows, or visualization methods used",
      "Accessibility, clarity, and decision-support value",
    ],
  },
];
