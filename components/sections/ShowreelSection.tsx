import { Play } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ShowreelSection() {
  return (
    <section className="container-x py-24">
      <SectionHeading
        eyebrow="Selected Showreel"
        title="A premium frame for your strongest cuts."
        copy="The video slot is ready for your showreel. Until final reels are added, it behaves as a polished cinematic placeholder."
      />
      <ScrollReveal>
        <div className="glass group relative overflow-hidden rounded-3xl">
          <div className="relative aspect-video overflow-hidden bg-surface-card">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(86,141,255,0.24),transparent_48%),linear-gradient(135deg,#131313,#201f1f_45%,#0e0e0e)]" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(90deg,rgba(176,198,255,0.2)_0_10%,transparent_10%_13%,rgba(223,183,255,0.18)_13%_28%,transparent_28%_31%,rgba(255,181,158,0.2)_31%_52%,transparent_52%_56%,rgba(86,141,255,0.18)_56%_80%,transparent_80%)] opacity-70" />
            <button className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-electric-flow text-white shadow-glow transition duration-300 group-hover:scale-105">
              <Play fill="currentColor" size={30} className="ml-1" />
            </button>
            <p className="absolute bottom-8 left-8 font-mono text-xs uppercase tracking-[0.18em] text-primary">
              Showreel coming soon
            </p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
