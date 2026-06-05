import { Mail, MapPin, Instagram, Youtube } from "lucide-react";
import { ContactForm } from "@/components/ui/ContactForm";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ContactSection() {
  return (
    <section id="contact" className="container-x py-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <ScrollReveal>
          <p className="section-label mb-5">Get In Touch</p>
          <h2 className="font-syne text-5xl font-extrabold leading-tight tracking-[-0.05em] md:text-7xl">
            Let’s build <span className="grad-text">something</span> worth replaying.
          </h2>
          <p className="mt-7 max-w-md text-lg leading-8 text-on-muted/72">
            Share the brief, footage status, timeline, and references. I’ll help shape it into a clear production plan.
          </p>
          <div className="mt-9 space-y-5">
            <a href="mailto:sajal@example.com" className="flex items-center gap-4 text-on-muted transition hover:text-primary">
              <span className="glass grid h-12 w-12 place-items-center rounded-2xl">
                <Mail size={19} />
              </span>
              sajal@example.com
            </a>
            <div className="flex items-center gap-4 text-on-muted">
              <span className="glass grid h-12 w-12 place-items-center rounded-2xl">
                <MapPin size={19} />
              </span>
              India and Remote Worldwide
            </div>
          </div>
          <div className="mt-9 flex gap-3">
            <a aria-label="Instagram" href="#" className="glass grid h-11 w-11 place-items-center rounded-2xl text-on-muted transition hover:text-primary">
              <Instagram size={18} />
            </a>
            <a aria-label="YouTube" href="#" className="glass grid h-11 w-11 place-items-center rounded-2xl text-on-muted transition hover:text-primary">
              <Youtube size={18} />
            </a>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <ContactForm />
        </ScrollReveal>
      </div>
    </section>
  );
}
