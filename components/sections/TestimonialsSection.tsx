import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function TestimonialsSection() {
  return (
    <section className="container-x py-24">
      <SectionHeading eyebrow="Client Notes" title="Premium work should feel easy to trust." align="center" />
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <ScrollReveal key={testimonial.name} delay={index * 0.05}>
            <figure className="glass h-full rounded-2xl p-7">
              <blockquote className="text-sm leading-7 text-on-muted/78">“{testimonial.quote}”</blockquote>
              <figcaption className="mt-8">
                <p className="font-syne font-bold">{testimonial.name}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-on-muted/45">{testimonial.role}</p>
              </figcaption>
            </figure>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
