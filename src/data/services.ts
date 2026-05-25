import {
  Layout,
  Megaphone,
  Package,
  Presentation,
  Share2,
  Sparkles,
  FileSliders,
  Palette,
} from "lucide-react";

export const services = [
  {
    title: "Brand Identity Design",
    description:
      "Logo systems, color palettes, and visual guidelines for cohesive brands.",
    icon: Palette,
  },
  {
    title: "Presentation Design",
    description:
      "Professional layouts that make your message clear, modern, and memorable.",
    icon: Layout,
  },
  {
    title: "PowerPoint Design",
    description:
      "Editable PowerPoint templates with polished branding and consistency.",
    icon: FileSliders,
  },
  {
    title: "Slide Deck Design",
    description:
      "Investor-ready and sales-focused decks with clear hierarchy and premium visuals.",
    icon: Presentation,
  },
  {
    title: "Social Media Design",
    description:
      "Scroll-stopping posts, stories, and ad creatives for every platform.",
    icon: Share2,
  },
  {
    title: "Digital Marketing Design",
    description:
      "Campaign visuals, ads, and promotional graphics built to convert.",
    icon: Megaphone,
  },
  {
    title: "Menu Design",
    description:
      "Restaurant and food menus that look appetizing, clear, and on-brand.",
    icon: Megaphone,
  },
  {
    title: "Product Design",
    description:
      "Packaging, labels, and product visuals that strengthen shelf appeal.",
    icon: Package,
  },
  {
    title: "Stained Glass Design",
    description:
      "Decorative window art and stained-glass-inspired brand visuals.",
    icon: Sparkles,
  },
  {
    title: "Canva Templates",
    description:
      "Editable template bundles for fast, consistent content creation.",
    icon: Sparkles,
  },
] as const;
