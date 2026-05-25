import { portfolioSections } from "@/data/portfolio-sections";

export function getPortfolioSection(sectionId: string) {
  return portfolioSections.find((s) => s.id === sectionId);
}

export function getAllPortfolioSectionIds() {
  return portfolioSections.map((s) => s.id);
}
