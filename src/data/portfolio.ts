export interface PortfolioProject {
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  timeframe: string;
  order: number;
  isPlaceholder: boolean;
  overview: string;
  keyElements: string[];
}
