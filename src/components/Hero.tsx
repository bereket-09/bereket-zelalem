"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { person } from "@/content/profile";
import { ArrowUpRight, Frame } from "./ui";

const ease = [0.16, 1, 0.3, 1] as const;

/** Stacked windows of real product screens — dashboards plus a mobile app. */
function Deck() {
  const { scrollY } = useScroll();
  const back = useTransform(scrollY, [0, 600], [0, -30]);
  const mid = useTransform(scrollY, [0, 600], [0, -15]);
  const front = useTransform(scrollY, [0, 600], [0, 8]);

  return (
    <div className="relative mx-auto aspect-[1/0.88] w-full max-w-[760px]">
      <motion.div
        style={{ y: back }}
        initial={{ opacity: 0, x: 30, rotate: -8 }}
        animate={{ opacity: 1, x: 0, rotate: -6 }}
        transition={{ duration: 1, ease, delay: 0.35 }}
        className="absolute right-0 top-0 w-[74%]"
      >
        <Frame src="/work/devicelens-subscriber.webp" alt="DeviceLens — subscriber device profile" sizes="400px" />
      </motion.div>

      <motion.div
        style={{ y: mid }}
        initial={{ opacity: 0, x: -30, rotate: 6 }}
        animate={{ opacity: 1, x: 0, rotate: 3 }}
        transition={{ duration: 1, ease, delay: 0.5 }}
        className="absolute left-0 top-[18%] w-[70%]"
      >
        <Frame src="/work/auramed-dashboard.webp" alt="AuraMed Pharmacy dashboard" sizes="380px" />
      </motion.div>

      <motion.div
        style={{ y: front }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease, delay: 0.65 }}
        className="absolute bottom-[4%] right-[4%] w-[78%]"
      >
        <Frame src="/work/nova-sms-overview.webp" alt="Nova SMS — platform overview" sizes="420px" priority />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24, rotate: -4 }}
        animate={{ opacity: 1, y: 0, rotate: -4 }}
        transition={{ duration: 1, ease, delay: 0.8 }}
        className="absolute -bottom-2 left-[1%] w-[20%]"
      >
        <div className="overflow-hidden rounded-[1.4rem] border-4 border-panel-2 bg-ink-2 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)]">
          <div className="relative aspect-[9/19]">
            <Image src="/work/ddu-mobile.webp" alt="Digital Campus mobile app" fill sizes="120px" className="object-cover object-top" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease, delay },
});

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-fade-b absolute inset-0 opacity-60" />
        <div className="absolute -left-40 top-10 size-[34rem] rounded-full bg-accent/15 blur-[120px]" />
        <div className="absolute -right-40 top-40 size-[30rem] rounded-full bg-accent2/10 blur-[120px]" />
      </div>

      <div className="relative grid min-h-[100dvh] items-center gap-16 px-5 pb-20 pt-32 md:px-12 lg:grid-cols-2 lg:gap-24 xl:gap-36 xl:px-24">
        <div>
          <motion.p {...fade(0.1)} className="font-mono text-base text-accent2">
            Hi, my name is
          </motion.p>

          <motion.h1 {...fade(0.2)} className="mt-5 text-5xl font-semibold leading-[1.0] sm:text-6xl lg:text-7xl xl:text-8xl">
            Bereket <span className="text-gradient">Zelalem.</span>
          </motion.h1>

          <motion.p {...fade(0.3)} className="mt-9 text-xl font-medium text-fg/85 sm:text-2xl xl:text-3xl">
            Senior Full-Stack Developer, Team Lead &amp; AI Developer.
          </motion.p>

          <motion.p {...fade(0.4)} className="mt-6 max-w-xl text-base leading-relaxed text-muted xl:text-lg">
            <b className="font-medium text-fg">5+ years</b> as a full-stack and backend engineer, telecom &amp; VAS engineer
            and AI developer. I&apos;m an <b className="font-medium text-fg">international 24/7 team lead</b>, a project
            manager and open-source contributor, and I build products at{" "}
            <a
              href={person.links.roha}
              target="_blank"
              rel="noreferrer"
              className="text-fg underline decoration-accent/60 underline-offset-4 hover:decoration-accent2"
            >
              Roha Labs
            </a>
            .
          </motion.p>

          <motion.p {...fade(0.45)} className="mt-7 flex items-center gap-2 font-mono text-sm text-faint">
            <span className="animate-pulse-dot size-1.5 rounded-full bg-mint" />
            Open to senior &amp; lead roles · {person.location}
          </motion.p>

          <motion.div {...fade(0.5)} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="bg-gradient-brand inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              View my work <ArrowUpRight />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-line-2 px-7 py-3.5 font-medium transition-colors hover:bg-white/5"
            >
              Get in touch
            </a>
          </motion.div>
          <motion.div {...fade(0.55)} className="mt-8 flex items-center gap-6 font-mono text-sm text-muted">
            <a href={person.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-fg">LinkedIn ↗</a>
            <a href={person.links.github} target="_blank" rel="noreferrer" className="hover:text-fg">GitHub ↗</a>
            <a href={`mailto:${person.email}`} className="hover:text-fg">Email ↗</a>
          </motion.div>
        </div>

        <Deck />
      </div>
    </section>
  );
}
