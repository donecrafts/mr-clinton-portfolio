"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  heroCarouselSlides,
  HERO_CAROUSEL_INTERVAL_MS,
  type HeroCarouselSlide,
} from "@/data/hero-carousel";
import { cn } from "@/lib/utils";

interface HeroCarouselBgProps {
  slides?: HeroCarouselSlide[];
  intervalMs?: number;
  className?: string;
  index: number;
  onIndexChange: (index: number) => void;
}

export function HeroCarouselBg({
  slides = heroCarouselSlides,
  intervalMs = HERO_CAROUSEL_INTERVAL_MS,
  className,
  index,
  onIndexChange,
}: HeroCarouselBgProps) {
  const [failedSrc, setFailedSrc] = useState<Record<string, string>>({});

  const goTo = (next: number) => {
    onIndexChange((next + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(() => goTo(index + 1), intervalMs);
    return () => clearInterval(timer);
  }, [index, intervalMs, slides.length]);

  const current = slides[index];
  const src = failedSrc[current.id] ?? current.image;

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)} aria-hidden>
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={src}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
            onError={() => {
              if (current.fallback && failedSrc[current.id] !== current.fallback) {
                setFailedSrc((prev) => ({ ...prev, [current.id]: current.fallback! }));
              }
            }}
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/70 to-background/95" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-background/80" />

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-4">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-background/40 text-foreground backdrop-blur-md transition-colors hover:border-accent/50 hover:bg-background/60"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === index ? "w-8 bg-accent" : "w-2 bg-white/30 hover:bg-white/50"
              )}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(index + 1)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-background/40 text-foreground backdrop-blur-md transition-colors hover:border-accent/50 hover:bg-background/60"
          aria-label="Next slide"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
