import { assets } from "@/lib/assets";
import { portfolioSections } from "@/data/portfolio-sections";

/** Edit slides or swap image paths to customize the hero background carousel */
export interface HeroCarouselSlide {
  id: string;
  image: string;
  alt: string;
  fallback?: string;
}

const fallback =
  "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1920&q=80";

const sectionSlides: HeroCarouselSlide[] = portfolioSections
  .filter((s) => s.items.length > 0)
  .slice(0, 5)
  .map((section, i) => ({
    id: `hero-section-${i + 1}`,
    image: section.items[0].image,
    alt: section.title,
    fallback,
  }));

export const heroCarouselSlides: HeroCarouselSlide[] = [
  {
    id: "hero-designer",
    image: assets.asset("hero", "designer.jpg"),
    alt: `${sectionSlides[0]?.alt ?? "Creative"} — Mr. Clinton`,
    fallback,
  },
  ...sectionSlides,
];

export const HERO_CAROUSEL_INTERVAL_MS = 5000;
