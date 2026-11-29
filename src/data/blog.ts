export interface BlogSection {
  heading?: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  publishedAt: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  isPlaceholder: boolean;
  sections: BlogSection[];
}

/**
 * Personal Blog Articles.
 * Replace these clearly marked placeholder articles with your own original writings.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: "lessons-from-working-in-community-health",
    title: "Lessons from Working in Community Health",
    category: "Community Health",
    excerpt:
      "Placeholder essay exploring how listening, local trust, and context-sensitive communication shape meaningful community health initiatives.",
    publishedAt: "Placeholder · Draft Template",
    readingTime: "4 min read",
    image: "/images/blog-community.svg",
    imageAlt:
      "Minimalist editorial placeholder image for Lessons from Working in Community Health",
    isPlaceholder: true,
    sections: [
      {
        paragraphs: [
          "This is a sample placeholder article template designed to show how long-form essays will appear on prakashsubediblog.com. Replace this text with your own authentic experiences, observations, and reflections.",
          "Community health begins long before a program or intervention is introduced. It starts with understanding everyday realities, respecting local knowledge, and building genuine trust with the people a health initiative aims to serve.",
        ],
      },
      {
        heading: "Listening Before Designing",
        paragraphs: [
          "Effective health promotion rarely relies on one-way messaging alone. When communities are invited to share their perspectives, barriers become clearer and solutions become far more practical and sustainable.",
        ],
      },
      {
        heading: "Small Steps, Lasting Trust",
        paragraphs: [
          "Use this section to share specific personal lessons, field reflections, or takeaways you want readers and colleagues to remember.",
        ],
      },
    ],
  },
  {
    slug: "why-digital-health-literacy-matters",
    title: "Why Digital Health Literacy Matters",
    category: "Digital Health",
    excerpt:
      "Placeholder article examining the intersection of technology, accessible health information, and equitable digital literacy for communities.",
    publishedAt: "Placeholder · Draft Template",
    readingTime: "5 min read",
    image: "/images/blog-digital.svg",
    imageAlt:
      "Minimalist editorial placeholder image for Why Digital Health Literacy Matters",
    isPlaceholder: true,
    sections: [
      {
        paragraphs: [
          "This is a sample placeholder article template. Replace it with your own writing on digital health, online health information, and technology in public health.",
          "As health services, educational campaigns, and information ecosystems increasingly move online, access to technology alone is not enough. People also need the confidence and critical skills to navigate, evaluate, and use digital health information safely.",
        ],
      },
      {
        heading: "Bridging Access and Understanding",
        paragraphs: [
          "Digital tools hold real promise for reaching underserved populations, supporting youth health education, and strengthening health systems—provided they are designed with clarity, cultural relevance, and inclusion at the center.",
        ],
      },
      {
        heading: "Looking Ahead",
        paragraphs: [
          "Expand this section with your thoughts on practical digital literacy strategies, local language content, or ethical technology adoption in public health.",
        ],
      },
    ],
  },
  {
    slug: "reflections-on-my-public-health-journey",
    title: "Reflections on My Public Health Journey",
    category: "Reflections",
    excerpt:
      "Placeholder reflection on continuous learning, curiosity across disciplines, and why public health remains a deeply human endeavor.",
    publishedAt: "Placeholder · Draft Template",
    readingTime: "4 min read",
    image: "/images/blog-journey.svg",
    imageAlt:
      "Minimalist editorial placeholder image for Reflections on My Public Health Journey",
    isPlaceholder: true,
    sections: [
      {
        paragraphs: [
          "This is a sample placeholder article template. Replace this content with your personal reflections, milestones, and evolving perspective on public health.",
          "Working and learning in public health invites constant curiosity. It connects population-level data with individual dignity, policy decisions with lived experiences, and scientific evidence with community action.",
        ],
      },
      {
        heading: "Staying a Lifelong Learner",
        paragraphs: [
          "Every conversation, research paper, and community interaction adds nuance to how we understand health systems, equity, and prevention.",
        ],
      },
      {
        heading: "Why Write Openly",
        paragraphs: [
          "Use this space to reflect on why you created this website and what kinds of questions and ideas you hope to explore with readers over time.",
        ],
      },
    ],
  },
];
