"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site";
import { heroCarouselSlides } from "@/data/hero-carousel";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { HeroCarouselBg } from "@/components/shared/hero-carousel-bg";
import { PortfolioImage } from "@/components/shared/portfolio-image";

export function HeroSection() {
  const [slideIndex, setSlideIndex] = useState(0);
  const previewSlide = heroCarouselSlides[slideIndex];

  return (
    <section className="relative min-h-screen overflow-hidden pt-28 pb-24">
      <HeroCarouselBg index={slideIndex} onIndexChange={setSlideIndex} />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="space-y-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-background/60 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-accent backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              {siteConfig.tagline}
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              {siteConfig.hero.headline}
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              {siteConfig.hero.subheadline}
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="#portfolio">
                  View Portfolio
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="#contact">Hire Me</Link>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <p className="text-sm text-muted">
              Trusted by startups, agencies, and growing brands worldwide.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/15 shadow-2xl shadow-accent/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={previewSlide.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <PortfolioImage
                  src={previewSlide.image}
                  alt={previewSlide.alt}
                  fallback={previewSlide.fallback}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={slideIndex === 0}
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/10 bg-background/50 px-4 py-3 backdrop-blur-md">
              <p className="text-xs font-medium uppercase tracking-wider text-accent">
                Featured Work
              </p>
              <p className="mt-1 line-clamp-2 text-sm font-medium">{previewSlide.alt}</p>
            </div>
          </div>
          <motion.div
            animate={{ rotate: [0, 5, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -bottom-6 -left-6 rounded-2xl border border-white/10 bg-surface/90 px-5 py-4 backdrop-blur-xl"
          >
            <p className="text-2xl font-bold text-accent">{siteConfig.about.yearsExperience}</p>
            <p className="text-xs text-muted">Years Experience</p>
          </motion.div>
          <div className="absolute -top-3 -right-3 overflow-hidden rounded-2xl border-2 border-accent/40 bg-background p-1 shadow-lg">
            <div className="relative h-14 w-14 overflow-hidden rounded-xl">
              <Image
                src={siteConfig.logo}
                alt={siteConfig.brandName}
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
