"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  ["Work", "#work"],
  ["Services", "#services"],
  ["About", "#about"],
  ["Pricing", "#pricing"],
  ["Contact", "#contact"]
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-4 z-50 px-4">
      <nav
        className={cn(
          "glass mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 transition duration-300 md:px-6",
          scrolled && "border-white/15 bg-[#0e0e0e]/85 shadow-glow"
        )}
      >
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-electric-flow font-syne text-sm font-extrabold text-white">
            SK
          </span>
          <span className="font-syne text-base font-extrabold tracking-[-0.03em] text-on-surface md:text-lg">
            SAJAL KHARE
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-on-muted/70 transition hover:text-primary"
            >
              {label}
            </Link>
          ))}
        </div>

        <Link
          href="#contact"
          className="hidden rounded-full bg-electric-flow px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white shadow-glow transition hover:scale-[1.02] md:inline-flex"
        >
          Start Project
        </Link>

        <button
          aria-label="Toggle menu"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-on-surface md:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open ? (
        <div className="glass mx-auto mt-2 flex max-w-7xl flex-col rounded-2xl p-4 md:hidden">
          {navItems.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 font-mono text-xs uppercase tracking-[0.16em] text-on-muted"
            >
              {label}
            </Link>
          ))}
        </div>
      ) : null}
    </header>
  );
}
