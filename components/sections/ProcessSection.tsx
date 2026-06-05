import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  ["01", "Brief", "We define the story, platform, audience, references, and delivery needs."],
  ["02", "Build", "Footage, graphics, typography, transitions, and sound design come together."],
  ["03", "Refine", "We tighten pacing, polish color, check brand details, and prepare revisions."],
  ["04", "Deliver", "Final files are exported for every platform with clean naming and handoff."]
];

export function ProcessSection() {
  return (
    <section className="container-x py-24">
      <SectionHeading eyebrow="Process" title="Clear enough for clients, flexible enough for creative work." />
      <div className="grid gap-4 md:grid-cols-4">
        {steps.map(([number, title, copy], index) => (
          <ScrollReveal key={number} delay={index * 0.05}>
            <div className="border-t border-white/15 pt-5">
              <p className="font-mono text-xs text-primary">{number}</p>
              <h3 className="mt-5 font-syne text-2xl font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-on-muted/68">{copy}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
