import Image from "next/image";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

export function FeaturedWorkSection() {
  return (
    <section id="work" className="container-x py-24">
      <SectionHeading
        eyebrow="Selected Work"
        title="Campaign-ready visuals with cinematic energy."
        copy="A flexible project grid for real edits, thumbnails, motion packs, and personal brand case studies."
      />
      <div className="grid auto-rows-[260px] grid-cols-1 gap-5 md:grid-cols-3">
        {projects.map((project, index) => (
          <ScrollReveal
            key={project.title}
            delay={index * 0.04}
            className={cn(project.span === "lg" && "md:row-span-2", project.span === "md" && "md:col-span-2")}
          >
            <article className="glass group relative h-full overflow-hidden rounded-2xl">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="section-label mb-2 text-tertiary">{project.category}</p>
                <h3 className="font-syne text-2xl font-bold">{project.title}</h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-on-muted/72">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded bg-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-on-muted/80">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
