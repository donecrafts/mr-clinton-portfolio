"use client";

import { useState } from "react";
import type { PortfolioItem, PortfolioSection } from "@/data/portfolio";
import { PortfolioImage } from "@/components/shared/portfolio-image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface PortfolioGalleryProps {
  sections: PortfolioSection[];
}

export function PortfolioGallery({ sections }: PortfolioGalleryProps) {
  const [selected, setSelected] = useState<PortfolioItem | null>(null);

  return (
    <>
      <div className="space-y-20">
        {sections.map((section) => (
          <div key={section.id} id={section.id} className="scroll-mt-28">
            <div className="mb-8 flex flex-col gap-2 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{section.title}</h2>
              </div>
              <p className="text-sm text-muted">
                {section.items.length} {section.items.length === 1 ? "design" : "designs"}
              </p>
            </div>

            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {section.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item)}
                  className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-surface/50 text-left"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <PortfolioImage
                      src={item.image}
                      alt={item.title}
                      fallback={item.fallbackImage}
                      className="group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    <div className="absolute bottom-0 left-0 right-0 translate-y-2 p-4 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                      <p className="line-clamp-2 text-sm font-semibold">{item.title}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          {selected && (
            <>
              <div className="relative aspect-video overflow-hidden rounded-xl">
                <PortfolioImage
                  src={selected.image}
                  alt={selected.title}
                  fallback={selected.fallbackImage}
                  sizes="(max-width: 896px) 100vw, 896px"
                />
              </div>
              <DialogHeader>
                <DialogTitle>{selected.title}</DialogTitle>
                <DialogDescription>
                  {selected.category} — {selected.description}
                </DialogDescription>
              </DialogHeader>
              {selected.caseStudy && (
                <p className="text-sm leading-relaxed text-muted">{selected.caseStudy}</p>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
