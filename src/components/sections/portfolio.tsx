import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import { portfolioSections } from "@/data/portfolio-sections";
import { Reveal } from "@/components/shared/reveal";
import { PortfolioImage } from "@/components/shared/portfolio-image";
import { SectionPreviewCard } from "@/components/portfolio/section-preview-card";

const totalCount = portfolioSections.reduce((n, s) => n + s.items.length, 0);
const allPreview = portfolioSections[0]?.items[0];

export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Portfolio
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Work Organized By Category
          </h2>
          <p className="mt-4 text-muted">
            {totalCount} designs across {portfolioSections.length} specialties — pick a
            category to view the full gallery.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            <Link
              href="/portfolio"
              className="group relative overflow-hidden rounded-2xl border border-white/10 text-left transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10"
            >
              <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-surface">
                {allPreview ? (
                  <>
                    <PortfolioImage
                      src={allPreview.image}
                      alt="All work"
                      fallback={allPreview.fallbackImage}
                      className="opacity-40 blur-[1px] transition-transform duration-500 group-hover:scale-105"
                      sizes="25vw"
                    />
                    <div className="absolute inset-0 bg-background/70" />
                  </>
                ) : null}
                <LayoutGrid className="relative z-10 h-10 w-10 text-accent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {totalCount} designs
                </p>
                <h3 className="mt-1 text-base font-bold sm:text-lg">View All Work</h3>
              </div>
            </Link>

            {portfolioSections.map((section) => (
              <SectionPreviewCard
                key={section.id}
                section={section}
                href={`/portfolio/${section.id}`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
