import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PortfolioSection } from "@/data/portfolio";
import { PortfolioImage } from "@/components/shared/portfolio-image";
import { cn } from "@/lib/utils";

interface SectionPreviewCardProps {
  section: PortfolioSection;
  href: string;
  className?: string;
}

export function SectionPreviewCard({ section, href, className }: SectionPreviewCardProps) {
  const preview = section.items[0];
  if (!preview) return null;

  return (
    <Link
      href={href}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/10 text-left transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10",
        className
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <PortfolioImage
          src={preview.image}
          alt={section.title}
          fallback={preview.fallbackImage}
          className="transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-accent/10 opacity-0 transition-opacity group-hover:opacity-100" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          {section.items.length} {section.items.length === 1 ? "design" : "designs"}
        </p>
        <h3 className="mt-1 text-base font-bold leading-snug sm:text-lg">{section.title}</h3>
        <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-muted opacity-0 transition-opacity group-hover:opacity-100">
          View gallery
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
