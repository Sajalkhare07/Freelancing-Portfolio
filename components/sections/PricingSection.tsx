import { Check } from "lucide-react";
import { pricing } from "@/data/pricing";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

export function PricingSection() {
  return (
    <section id="pricing" className="bg-black/20 py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Investment"
          title="Packages shaped for clean, premium delivery."
          copy="Simple starting points. Every project can be scoped around final length, format count, and motion complexity."
          align="center"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {pricing.map((plan, index) => (
            <ScrollReveal key={plan.name} delay={index * 0.05}>
              <article
                className={cn(
                  "relative h-full rounded-2xl p-7",
                  plan.featured ? "border border-primary/40 bg-primary/10 shadow-glow" : "glass"
                )}
              >
                {plan.featured ? (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-electric-flow px-4 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white">
                    Most Popular
                  </span>
                ) : null}
                <p className="section-label mb-4 text-tertiary">{plan.name}</p>
                <h3 className="font-syne text-4xl font-extrabold grad-text">{plan.price}</h3>
                <p className="mt-4 min-h-16 text-sm leading-7 text-on-muted/70">{plan.description}</p>
                <ul className="mt-7 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-on-muted/82">
                      <Check size={16} className="text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button href="#contact" variant={plan.featured ? "primary" : "glass"} className="mt-8 w-full">
                  Start With {plan.name}
                </Button>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
