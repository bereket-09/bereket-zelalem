"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { person, roles, stats } from "@/content/profile";
import { ArrowUpRight, Frame } from "./ui";

const ease = [0.16, 1, 0.3, 1] as const;

function RoleTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % roles.length), 2400);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-flex h-[1.4em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease }}
          className="text-gradient whitespace-nowrap font-medium"
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Deck() {
  const { scrollY } = useScroll();
  const back = useTransform(scrollY, [0, 600], [0, -40]);
  const mid = useTransform(scrollY, [0, 600], [0, -20]);
  const front = useTransform(scrollY, [0, 600], [0, 10]);

  return (
    <div className="relative mx-auto aspect-[1/0.9] w-full max-w-[800px]">
      <motion.div
        style={{ y: back }}
        initial={{ opacity: 0, x: 40, rotate: -8 }}
        animate={{ opacity: 1, x: 0, rotate: -6 }}
        transition={{ duration: 1, ease, delay: 0.35 }}
        className="absolute right-0 top-0 w-[74%]"
      >
        <Frame src="/work/devicelens-subscriber.webp" alt="DeviceLens — subscriber device profile" sizes="480px" />
      </motion.div>

      <motion.div
        style={{ y: mid }}
        initial={{ opacity: 0, x: -40, rotate: 6 }}
        animate={{ opacity: 1, x: 0, rotate: 3 }}
        transition={{ duration: 1, ease, delay: 0.5 }}
        className="absolute left-0 top-[18%] w-[70%]"
      >
        <Frame src="/work/auramed-dashboard.webp" alt="AuraMed Pharmacy dashboard" sizes="460px" />
      </motion.div>

      <motion.div
        style={{ y: front }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease, delay: 0.65 }}
        className="absolute bottom-[4%] right-[4%] w-[80%]"
      >
        <Frame src="/work/nova-sms-overview.webp" alt="Nova SMS — platform overview" sizes="500px" priority />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30, rotate: -4 }}
        animate={{ opacity: 1, y: 0, rotate: -4 }}
        transition={{ duration: 1, ease, delay: 0.8 }}
        className="absolute -bottom-2 left-[1%] w-[19%]"
      >
        <div className="overflow-hidden rounded-[1.6rem] border-4 border-panel-2 bg-ink-2 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)]">
          <div className="relative aspect-[9/19]">
            <Image src="/work/ddu-mobile.webp" alt="Digital Campus mobile app" fill sizes="160px" className="object-cover object-top" />
          </div>
        </div>
      </motion.div>

      <StatChip className="left-[-2%] top-[6%]" delay={1.0} dot="bg-amber">
        <b className="text-amber">Millions</b> of transactions / day
      </StatChip>
      <StatChip className="right-[-3%] top-[44%]" delay={1.15} dot="bg-cyan">
        24/7 · <b className="text-cyan">LATAM · EMEA · APAC</b>
      </StatChip>
      <StatChip className="bottom-[-4%] right-[10%]" delay={1.3} dot="bg-violet">
        <b className="text-violet">30+</b> products shipped
      </StatChip>
    </div>
  );
}

function StatChip({
  children,
  className,
  delay,
  dot,
}: {
  children: React.ReactNode;
  className: string;
  delay: number;
  dot: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease, delay }}
      className={`absolute z-10 hidden sm:block ${className}`}
    >
      <div className="animate-float flex items-center gap-2 rounded-full border border-line-2 bg-ink/80 px-3.5 py-2 font-mono text-[0.72rem] text-muted shadow-xl backdrop-blur-md">
        <span className={`size-1.5 rounded-full ${dot}`} />
        <span>{children}</span>
      </div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      {/* backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid mask-fade-b absolute inset-0 opacity-70" />
        <div className="absolute -left-40 top-10 size-[38rem] rounded-full bg-violet/20 blur-[120px]" />
        <div className="absolute -right-40 top-40 size-[34rem] rounded-full bg-cyan/15 blur-[120px]" />
      </div>

      <div className="relative mx-auto grid max-w-[90rem] items-center gap-14 px-5 md:px-8 lg:grid-cols-[0.95fr_1.1fr] lg:gap-12">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-3 rounded-full border border-line-2 bg-white/[0.03] py-1.5 pl-1.5 pr-4"
          >
            <span className="relative size-8 overflow-hidden rounded-full bg-panel-2 ring-1 ring-line-2">
              <Image src="/avatar.png" alt="Bereket Zelalem" fill sizes="32px" className="object-cover object-top" />
            </span>
            <span className="text-sm text-fg">{person.name}</span>
            <span className="flex items-center gap-1.5 font-mono text-[0.7rem] text-mint">
              <span className="animate-pulse-dot size-1.5 rounded-full bg-mint" />
              Open to senior &amp; lead roles
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
            className="mt-7 text-[2.5rem] font-semibold leading-[1.03] sm:text-6xl xl:text-[4.1rem] 2xl:text-[4.5rem]"
          >
            I build software that carries{" "}
            <span className="font-serif text-[1.08em] font-normal italic text-gradient">millions</span> — and lead
            the teams that keep it running.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.25 }}
            className="mt-6 text-lg text-muted md:text-xl"
          >
            <span className="text-faint">Currently — </span>
            <RoleTicker />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.35 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg"
          >
            Senior backend &amp; full-stack engineer and AI-focused builder with 5+ years shipping carrier-grade telecom
            platforms, ERPs, mobile apps and AI products — from architecture and DevOps to production. Today I lead 24/7
            technical support across three regions and run my studio,{" "}
            <a href={person.links.roha} target="_blank" rel="noreferrer" className="text-fg underline decoration-violet/60 underline-offset-4 hover:decoration-cyan">
              Roha Labs
            </a>
            .
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.45 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href="#work" className="bg-gradient-brand inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-medium text-ink transition-transform hover:-translate-y-0.5">
              Explore my work <ArrowUpRight />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-line-2 px-6 py-3.5 font-medium transition-colors hover:border-fg/40 hover:bg-white/5">
              Get in touch
            </a>
            <a href={person.links.linkedin} target="_blank" rel="noreferrer" className="ml-1 font-mono text-sm text-muted hover:text-fg">
              LinkedIn ↗
            </a>
            <a href={person.links.github} target="_blank" rel="noreferrer" className="font-mono text-sm text-muted hover:text-fg">
              GitHub ↗
            </a>
          </motion.div>
        </div>

        <Deck />
      </div>

      {/* stats */}
      <div className="relative mx-auto mt-20 max-w-[90rem] px-5 md:mt-28 md:px-8">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease, delay: i * 0.07 }}
              className={`flex flex-col-reverse bg-ink-2 px-6 py-6 ${i === stats.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}
            >
              <dt className="mt-1 text-sm text-muted">{s.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight md:text-4xl">
                {s.value === "Millions" ? <span className="text-amber">{s.value}</span> : s.value}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
