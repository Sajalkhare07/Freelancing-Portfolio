import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-electric-flow font-syne text-xs font-extrabold text-white">
            SK
          </span>
          <span className="font-syne font-extrabold text-on-surface">SAJAL KHARE</span>
        </Link>
        <div className="flex flex-wrap justify-center gap-5 font-mono text-[11px] uppercase tracking-[0.16em] text-on-muted/60">
          <Link href="#work">Showreel</Link>
          <Link href="#services">Services</Link>
          <Link href="#pricing">Pricing</Link>
          <Link href="#contact">Contact</Link>
        </div>
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.14em] text-on-muted/40">
          © 2026 Cinematic Digital Experiences
        </p>
      </div>
    </footer>
  );
}
