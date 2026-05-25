import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/shared/reveal";

export function AboutSection() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-white/10 shadow-2xl lg:max-w-none">
            <Image
              src={siteConfig.aboutImage}
              alt={siteConfig.designerName}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </Reveal>

          <div>
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                About
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Designing With Purpose & Precision
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted">{siteConfig.about.bio}</p>
            </Reveal>

            <Reveal delay={0.1} className="mt-8 rounded-2xl border border-white/10 bg-surface/60 p-6 backdrop-blur-xl">
              <p className="text-4xl font-bold text-accent">{siteConfig.about.yearsExperience}</p>
              <p className="mt-1 text-sm font-medium uppercase tracking-wider text-muted">
                Years of Experience
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.15} className="mt-12 rounded-2xl border border-white/10 bg-surface/60 p-8 backdrop-blur-xl">
          <h3 className="text-lg font-semibold">Creative Strengths</h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.about.strengths.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-muted">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2} className="mt-8 rounded-2xl border border-accent/20 bg-accent/5 p-8">
          <h3 className="text-lg font-semibold">Why Clients Trust {siteConfig.designerName}</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {siteConfig.about.trustPoints.map((item) => (
              <li key={item} className="text-sm leading-relaxed text-muted">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
