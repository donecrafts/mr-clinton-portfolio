export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  sectionId: string;
  description: string;
  image: string;
  fallbackImage?: string;
  caseStudy?: string;
}

export interface PortfolioSection {
  id: string;
  title: string;
  items: PortfolioItem[];
}
