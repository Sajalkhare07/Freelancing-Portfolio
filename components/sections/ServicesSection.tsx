import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ServicesSection() {
  return (
    <section id="services" className="container-x py-24">
      <SectionHeading
        eyebrow="Services"
        title="A compact creative studio for modern brands."
        copy="Each service is designed to work alone or as part of a larger launch package."
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <ScrollReveal key={service.title} delay={index * 0.04}>
              <article className="glass h-full rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/40">
                <div className="mb-7 grid h-12 w-12 place-items-center rounded-2xl bg-electric-flow text-white shadow-glow">
                  <Icon size={22} />
                </div>
                <h3 className="font-syne text-2xl font-bold">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-on-muted/70">{service.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tools.map((tool) => (
                    <span key={tool} className="rounded-full bg-white/[0.06] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-on-muted/60">
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
