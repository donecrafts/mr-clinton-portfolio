import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { portfolioSections } from "@/data/portfolio-sections";
import { PortfolioGallery } from "@/components/portfolio/portfolio-gallery";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `Portfolio | ${siteConfig.brandName}`,
  description: "Browse all creative design work by category.",
};

export default function PortfolioPage() {
  const total = portfolioSections.reduce((n, s) => n + s.items.length, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <Link
        href="/#portfolio"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to home
      </Link>

      <header className="mt-8 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Portfolio
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">All Work</h1>
        <p className="mt-4 text-muted">{total} designs across all categories.</p>
      </header>

      <div className="mt-14">
        <PortfolioGallery sections={portfolioSections} />
      </div>
    </div>
  );
}
