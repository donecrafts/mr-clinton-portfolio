import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PortfolioGallery } from "@/components/portfolio/portfolio-gallery";
import { getAllPortfolioSectionIds, getPortfolioSection } from "@/lib/portfolio";
import { siteConfig } from "@/data/site";

interface PageProps {
  params: Promise<{ sectionId: string }>;
}

export async function generateStaticParams() {
  return getAllPortfolioSectionIds().map((sectionId) => ({ sectionId }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { sectionId } = await params;
  const section = getPortfolioSection(sectionId);
  if (!section) return { title: "Portfolio" };

  return {
    title: `${section.title} | ${siteConfig.brandName}`,
    description: `View ${section.items.length} ${section.title.toLowerCase()} projects.`,
  };
}

export default async function PortfolioSectionPage({ params }: PageProps) {
  const { sectionId } = await params;
  const section = getPortfolioSection(sectionId);

  if (!section) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
      <Link
        href="/#portfolio"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to categories
      </Link>

      <header className="mt-8 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Portfolio
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          {section.title}
        </h1>
        <p className="mt-4 text-muted">
          {section.items.length} {section.items.length === 1 ? "design" : "designs"} in this
          collection.
        </p>
      </header>

      <div className="mt-14">
        <PortfolioGallery sections={[section]} />
      </div>
    </div>
  );
}
