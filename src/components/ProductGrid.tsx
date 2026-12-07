"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { alsoShipped, capabilityLabels, projects, type Capability, type Project } from "@/content/work";
import { roha } from "@/content/profile";
import { ArrowUpRight, Chip } from "./ui";

type Filter = "all" | Capability;
const filters: Filter[] = ["all", "ai", "telecom", "web", "mobile", "desktop", "enterprise", "opensource"];

function Lightbox({ p, onClose }: { p: Project; onClose: () => void }) {
  const [i, setI] = useState(0);
  const n = p.images.length;
  const next = useCallback(() => setI((v) => (v + 1) % n), [n]);
  const prev = useCallback(() => setI((v) => (v - 1 + n) % n), [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, next, prev]);

  const shot = p.images[i];
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={p.name}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-md md:p-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 30, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="grid max-h-full w-full max-w-6xl overflow-auto rounded-3xl border border-line-2 bg-panel lg:grid-cols-[1.6fr_1fr]"
      >
        <div className="relative bg-ink-2">
          <div className={`relative aspect-[16/10] ${shot.phone ? "bg-gradient-to-br from-violet/20 via-panel to-cyan/10" : ""}`}>
            <Image
              src={shot.src}
              alt={shot.alt}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className={shot.phone ? "object-contain p-6" : "object-contain"}
            />
          </div>
          {n > 1 && (
            <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
              <button type="button" onClick={prev} className="rounded-full border border-line-2 px-3 py-1.5 font-mono text-xs hover:bg-white/5" aria-label="Previous screenshot">
                ← Prev
              </button>
              <p className="truncate font-mono text-xs text-faint">
                {i + 1} / {n} · {shot.alt}
              </p>
              <button type="button" onClick={next} className="rounded-full border border-line-2 px-3 py-1.5 font-mono text-xs hover:bg-white/5" aria-label="Next screenshot">
                Next →
              </button>
            </div>
          )}
        </div>
        <div className="relative p-6 md:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-line-2 text-muted hover:text-fg"
          >
            ✕
          </button>
          <p className="eyebrow">{p.kind} · {p.industry}</p>
          <h3 className="mt-3 pr-10 text-2xl font-semibold">{p.name}</h3>
          {p.tagline && <p className="mt-2 font-serif text-xl italic text-fg/90">{p.tagline}</p>}
          <p className="mt-4 text-sm leading-relaxed text-muted">{p.overview ?? p.summary}</p>
          {p.highlights && (
            <ul className="mt-5 space-y-2">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm text-fg/85">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-cyan" />
                  {h}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-2">
            <a href={roha(p.slug)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-sm font-medium text-ink">
              Case study <ArrowUpRight />
            </a>
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line-2 px-4 py-2 text-sm font-medium hover:bg-white/5">
                Source <ArrowUpRight />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ProductGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<Project | null>(null);

  const list = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.caps.includes(filter))),
    [filter],
  );
  const extra = useMemo(
    () => (filter === "all" ? alsoShipped : alsoShipped.filter((a) => a.caps.includes(filter as Capability))),
    [filter],
  );

  return (
    <section id="catalogue" className="relative border-y border-line bg-ink-2/60 py-24 md:py-32">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-3">
              <span className="text-cyan">03</span>
              <span className="h-px w-8 bg-line-2" aria-hidden />
              The full catalogue
            </p>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.05] md:text-5xl">
              {projects.length + alsoShipped.length}+ products across 7 industries.
            </h2>
            <p className="mt-4 text-lg text-muted">Filter by what was built. Tap any product to browse its screens.</p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter products">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full border px-4 py-2 font-mono text-xs transition-colors ${
                  filter === f ? "border-transparent bg-fg text-ink" : "border-line-2 text-muted hover:text-fg"
                }`}
              >
                {f === "all" ? "All" : capabilityLabels[f]}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.button
                layout
                key={p.slug}
                type="button"
                onClick={() => setOpen(p)}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-panel text-left transition-colors hover:border-line-2"
              >
                <div className={`relative aspect-[16/10] overflow-hidden ${p.images[0].phone ? "bg-gradient-to-br from-violet/20 via-panel to-cyan/10" : "bg-ink-2"}`}>
                  <Image
                    src={p.images[0].src}
                    alt={p.images[0].alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className={`transition-transform duration-500 group-hover:scale-[1.04] ${p.images[0].phone ? "object-contain p-4" : "object-cover"}`}
                    style={p.images[0].phone ? undefined : { objectPosition: p.images[0].pos ?? "top left" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent opacity-80" />
                  <span className="absolute right-3 top-3 rounded-full border border-line-2 bg-ink/70 px-2.5 py-1 font-mono text-[0.65rem] text-muted backdrop-blur">
                    {p.images.length} {p.images.length === 1 ? "screen" : "screens"}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[0.68rem] uppercase tracking-wider text-faint">
                    {p.kind} · {p.industry}
                  </p>
                  <h3 className="mt-2 flex items-center justify-between gap-2 text-lg font-semibold">
                    {p.name}
                    <ArrowUpRight className="size-4 text-faint transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan" />
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{p.summary}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {p.caps.map((c) => (
                      <Chip key={c}>{capabilityLabels[c]}</Chip>
                    ))}
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {extra.length > 0 && (
          <div className="mt-12 rounded-2xl border border-dashed border-line-2 p-6">
            <p className="eyebrow">Also shipped</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {extra.map((a) => (
                <li key={a.name}>
                  {a.repo ? (
                    <a href={a.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm text-muted hover:border-line-2 hover:text-fg">
                      <b className="font-medium text-fg">{a.name}</b> — {a.note} <ArrowUpRight className="size-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex rounded-full border border-line px-3 py-1.5 text-sm text-muted">
                      <b className="mr-1 font-medium text-fg">{a.name}</b> — {a.note}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <AnimatePresence>{open && <Lightbox key={open.slug} p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
