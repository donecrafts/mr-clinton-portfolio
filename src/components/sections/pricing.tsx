import Link from "next/link";
import { Check } from "lucide-react";
import { pricingPackages } from "@/data/pricing";
import { Reveal } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function PricingSection() {
  return (
    <section id="pricing" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Pricing
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Packages Built For Every Stage
          </h2>
          <p className="mt-4 text-muted">
            Transparent packages — customize any plan to fit your project scope.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {pricingPackages.map((pkg, i) => (
            <Reveal key={pkg.name} delay={i * 0.08}>
              <Card
                className={cn(
                  "relative h-full",
                  pkg.popular && "border-accent/40 shadow-xl shadow-accent/10"
                )}
              >
                {pkg.popular && (
                  <Badge variant="popular" className="absolute -top-3 left-1/2 -translate-x-1/2">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                  <p className="mt-2 text-4xl font-bold text-accent">{pkg.price}</p>
                  <p className="text-sm text-muted">{pkg.delivery}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-muted">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="mt-8 w-full" variant={pkg.popular ? "default" : "secondary"}>
                    <Link href="#contact">Get Started</Link>
                  </Button>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
