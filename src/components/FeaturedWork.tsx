"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projects, capabilityLabels, type Project } from "@/content/work";
import { roha } from "@/content/profile";
import { Reveal } from "./Reveal";
import { ArrowUpRight, Chip, SectionHead } from "./ui";

const FLAGSHIPS = ["nova-sms", "devicelens", "auramed-pharmacy", "digital-campus", "termdeck", "kemer"];

function Gallery({ p }: { p: Project }) {
  const [i, setI] = useState(0);
  const shot = p.images[i];
  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-line-2 bg-panel shadow-[0_40px_100px_-40px_rgb(0_0_0/0.95)]">
        <div className="flex items-center gap-1.5 border-b border-line bg-panel-2 px-4 py-2.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="size-2.5 rounded-full bg-[#28c840]/80" />
          <span className="ml-3 truncate font-mono text-[0.68rem] text-faint">{shot.alt}</span>
        </div>
        <div className={`relative aspect-[16/10] ${shot.phone ? "bg-gradient-to-br from-violet/20 via-panel to-cyan/10" : "bg-ink-2"}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={shot.src}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className={shot.phone ? "object-contain p-6" : "object-cover"}
                style={shot.phone ? undefined : { objectPosition: shot.pos ?? "top left" }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      {p.images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label={`${p.name} screenshots`}>
          {p.images.map((img, j) => (
            <button
              key={img.src}
              type="button"
              role="tab"
              aria-selected={j === i}
              aria-label={img.alt}
              onClick={() => setI(j)}
              className={`relative aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-lg border transition-all ${
                j === i ? "border-cyan ring-1 ring-cyan/50" : "border-line opacity-55 hover:opacity-100"
              }`}
            >
              <Image src={img.src} alt="" fill sizes="96px" className="object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Row({ p, flip, n }: { p: Project; flip: boolean; n: number }) {
  return (
    <Reveal>
      <article className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-14`}>
        <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
          <Gallery p={p} />
        </div>
        <div className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-3">
            <span className="text-cyan">{String(n).padStart(2, "0")}</span>
            {p.kind} · {p.industry}
          </p>
          <h3 className="mt-4 text-3xl font-semibold md:text-4xl">{p.name}</h3>
          {p.tagline && <p className="mt-3 font-serif text-2xl italic text-fg/90">{p.tagline}</p>}
          <p className="mt-4 leading-relaxed text-muted">{p.overview ?? p.summary}</p>
          {p.highlights && (
            <ul className="mt-6 space-y-2.5">
              {p.highlights.slice(0, 3).map((h) => (
                <li key={h} className="flex gap-3 text-sm text-fg/85">
                  <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0 text-mint" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                    <path d="m5 12.5 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {h}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-6 flex flex-wrap gap-1.5">
            {p.caps.map((c) => (
              <Chip key={c} tone="accent">{capabilityLabels[c]}</Chip>
            ))}
            {p.stack.slice(0, 5).map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={roha(p.slug)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              View case study <ArrowUpRight />
            </a>
            {p.repo && (
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line-2 px-5 py-2.5 text-sm font-medium hover:bg-white/5"
              >
                Source code <ArrowUpRight />
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function FeaturedWork() {
  const flagships = FLAGSHIPS.map((s) => projects.find((p) => p.slug === s)).filter(Boolean) as Project[];
  return (
    <section id="work" className="relative mx-auto max-w-[90rem] px-5 py-28 md:px-8 md:py-36">
      <SectionHead
        index="02"
        eyebrow="Selected work"
        title={
          <>
            Products I&apos;ve <span className="font-serif font-normal italic text-gradient">designed, built &amp; shipped</span>.
          </>
        }
        lead="Real screens from real products — carrier-grade telecom, healthcare, education and developer tools. Each one taken from idea to production."
      />
      <div className="space-y-28 md:space-y-36">
        {flagships.map((p, i) => (
          <Row key={p.slug} p={p} flip={i % 2 === 1} n={i + 1} />
        ))}
      </div>
    </section>
  );
}
