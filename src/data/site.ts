import { assets } from "@/lib/assets";

/**
 * Edit this file to customize brand info, contact details, and copy.
 */
export const siteConfig = {
  brandName: "Clinton Creative Studio",
  designerName: "Mr. Clinton",
  tagline: "Premium Visual Design for Growing Brands",
  logo: "/logo/photo_2026-05-21_09-34-14.jpg",
  heroImage: assets.asset("hero", "designer.jpg"),
  aboutImage: assets.asset("about", "profile.jpg"),

  colors: {
    black: "#0F0F0F",
    white: "#FFFFFF",
    gold: "#D4AF37",
  },

  contact: {
    whatsapp: "1234567890",
    email: "hello@clintoncreative.com",
    instagram: "https://instagram.com/yourhandle",
    behance: "https://behance.net/yourprofile",
  },

  hero: {
    headline: "Creative Designs That Make Brands Stand Out",
    subheadline:
      "We create premium slide decks, flyers, product labels, presentation designs, and powerful brand visuals that help businesses grow.",
  },

  about: {
    bio: "I help businesses communicate visually through high-converting and premium graphic designs that attract attention and build trust.",
    yearsExperience: "5+",
    strengths: [
      "Brand-focused visual storytelling",
      "High-converting marketing creatives",
      "Clean, premium, client-ready deliverables",
      "Fast turnaround with structured revisions",
    ],
    trustPoints: [
      "Consistent quality across every project",
      "Clear communication from brief to delivery",
      "Designs tailored to your audience and goals",
    ],
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Process", href: "#process" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ],

  footerTagline:
    "Premium graphic design for brands that want to look professional, memorable, and ready to convert.",
} as const;

export function whatsappUrl(number: string, message?: string) {
  const base = `https://wa.me/${number.replace(/\D/g, "")}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
