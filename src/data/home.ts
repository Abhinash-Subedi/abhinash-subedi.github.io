export interface HomeHero {
  eyebrow: string;
  heading: string;
  lead: string;
  note: string;
  primaryButton: string;
  secondaryButton: string;
  connectLabel: string;
}

export interface HomeAbout {
  sectionLabel: string;
  heading: string;
  quote: string;
  paragraphs: string[];
  readMoreLabel: string;
}

export interface HomeSectionHeading {
  sectionLabel: string;
  heading: string;
}

export interface HomePortfolio extends HomeSectionHeading {
  intro: string;
  linkLabel: string;
  linkLabelSuffix: string;
}
