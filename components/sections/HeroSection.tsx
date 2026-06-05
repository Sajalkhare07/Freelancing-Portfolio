"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { fadeUp, stagger } from "@/components/motion/variants";

const TimelineWave = dynamic(() => import("@/components/3d/TimelineWave").then((mod) => mod.TimelineWave), {
  ssr: false
});

const words = ["Cinematic", "Digital", "Experiences"];

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0">
        <Image
          src="/images/intro/editor-collage.png"
          alt="Cinematic editing studio collage for Sajal Khare"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-24"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface-dim/70 via-surface-dim/88 to-surface-dim" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(176,198,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(176,198,255,0.08)_1px,transparent_1px)] bg-[size:88px_88px] opacity-40" />
      </div>

      <TimelineWave />

      <motion.div
        className="container-x relative z-10 grid items-center gap-12 py-24 lg:grid-cols-[1.05fr_0.95fr]"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <div>
          <motion.div variants={fadeUp} className="glass mb-7 inline-flex items-center gap-3 rounded-full px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-tertiary-hot shadow-glow-warm" />
            <span className="section-label text-tertiary">Available for Projects</span>
          </motion.div>

          <motion.p variants={fadeUp} className="mb-4 text-lg text-on-muted/75 md:text-2xl">
            Video Editor / Motion Artist / Graphic Designer
          </motion.p>

          <motion.h1
            variants={stagger}
            className="font-syne text-5xl font-extrabold leading-[0.98] tracking-[-0.05em] text-on-surface md:text-7xl xl:text-8xl"
          >
            {words.map((word) => (
              <motion.span key={word} variants={fadeUp} className="block overflow-hidden">
                {word === "Digital" ? <span className="grad-text">{word}</span> : word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-7 max-w-xl text-base leading-8 text-on-muted/72 md:text-lg">
            I craft sharp edits, glowing motion systems, and brand visuals with the precision of an editing bay and the
            energy of a launch campaign.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button href="#work">View My Work</Button>
            <Button href="#contact" variant="glass">
              Hire Me
            </Button>
          </motion.div>
        </div>

        <motion.div variants={fadeUp} className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="glass relative overflow-hidden rounded-[28px] p-3">
            <Image
              src="/images/intro/sajal-portrait.jpeg"
              alt="Portrait of Sajal Khare"
              width={760}
              height={980}
              priority
              className="aspect-[4/5] rounded-[22px] object-cover"
            />
            <div className="absolute inset-3 rounded-[22px] bg-gradient-to-t from-black/65 via-transparent to-primary/10" />
            <div className="absolute bottom-8 left-8 right-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">Editor in frame</p>
              <p className="mt-2 font-syne text-2xl font-bold">Sajal Khare</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
