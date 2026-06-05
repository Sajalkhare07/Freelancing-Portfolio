import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const skills = ["Video Editing", "Motion Graphics", "Graphic Design", "Color Grading", "Brand Identity", "VFX"];

export function IntroSection() {
  return (
    <section id="about" className="container-x py-28">
      <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <ScrollReveal className="grid grid-cols-5 gap-3">
          <div className="glass col-span-3 overflow-hidden rounded-2xl">
            <Image
              src="/images/intro/editor-collage-alt.png"
              alt="Sajal working inside a cinematic editing studio"
              width={900}
              height={1200}
              className="h-full min-h-[420px] object-cover"
            />
          </div>
          <div className="col-span-2 flex flex-col gap-3">
            <div className="glass overflow-hidden rounded-2xl">
              <Image
                src="/images/intro/avatar-editor.png"
                alt="Stylized editor avatar matching the portfolio theme"
                width={520}
                height={680}
                className="aspect-[3/4] object-cover"
              />
            </div>
            <div className="glass rounded-2xl p-5">
              <p className="font-syne text-4xl font-extrabold grad-text">5+</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-on-muted/60">Creative Disciplines</p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <p className="section-label mb-4">Introduction</p>
          <h2 className="font-syne text-4xl font-extrabold leading-tight tracking-[-0.04em] md:text-6xl">
            Precision edits with a human face.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-on-muted/72">
            This portfolio uses your real portrait as the trust anchor, then surrounds it with cinematic editor-world
            visuals: glowing timelines, teal studio light, glass panels, and measured motion. The result feels personal,
            premium, and built for clients who care about craft.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span key={skill} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-on-muted/75">
                {skill}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
