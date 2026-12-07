import Image from "next/image";
import { experience, person, roha, selectedSlugs, whatIDo } from "@/content/profile";
import { projects, type Project } from "@/content/work";
import { Reveal } from "./Reveal";
import { ArrowUpRight, Logo, SectionHead } from "./ui";

/* ── What I do ───────────────────────────────────────────────── */
export function WhatIDo() {
  return (
    <section id="about" className="mx-auto max-w-[90rem] px-5 py-24 md:px-8 md:py-32">
      <SectionHead
        index="01"
        eyebrow="What I do"
        title={
          <>
            Backend to mobile, <span className="font-serif font-normal italic text-gradient">and the team behind it</span>.
          </>
        }
        lead="I design, build and run software end to end — and lead the people who keep it running."
      />
      <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {whatIDo.map((w, i) => (
          <Reveal key={w.id} delay={(i % 3) * 0.06} className="bg-ink-2">
            <div className="h-full p-7">
              <p className="font-mono text-xs text-cyan">0{i + 1}</p>
              <h3 className="mt-3 text-xl font-semibold">{w.title}</h3>
              <p className="mt-2 text-muted">{w.line}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── Selected work ───────────────────────────────────────────── */
function Card({ p }: { p: Project }) {
  const shot = p.images[0];
  return (
    <a
      href={roha(p.slug)}
      target="_blank"
      rel="noreferrer"
      className="group block overflow-hidden rounded-2xl border border-line bg-panel transition-colors hover:border-line-2"
    >
      <div className={`relative aspect-[16/10] overflow-hidden ${shot.phone ? "bg-gradient-to-br from-violet/20 via-panel to-cyan/10" : "bg-ink-2"}`}>
        <Image
          src={shot.src}
          alt={shot.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={`transition-transform duration-500 group-hover:scale-[1.03] ${shot.phone ? "object-contain p-4" : "object-cover"}`}
          style={shot.phone ? undefined : { objectPosition: shot.pos ?? "top left" }}
        />
      </div>
      <div className="p-5">
        <p className="font-mono text-[0.68rem] uppercase tracking-wider text-faint">{p.industry}</p>
        <h3 className="mt-1.5 flex items-center justify-between gap-2 text-lg font-semibold">
          {p.name}
          <ArrowUpRight className="size-4 text-faint transition-colors group-hover:text-cyan" />
        </h3>
        <p className="mt-1.5 text-sm text-muted">{p.tagline ?? p.kind}</p>
      </div>
    </a>
  );
}

export function Work() {
  const list = selectedSlugs.map((s) => projects.find((p) => p.slug === s)).filter(Boolean) as Project[];
  return (
    <section id="work" className="mx-auto max-w-[90rem] px-5 py-24 md:px-8 md:py-32">
      <SectionHead
        index="02"
        eyebrow="Selected work"
        title={
          <>
            A few things <span className="font-serif font-normal italic text-gradient">I&apos;ve built</span>.
          </>
        }
        lead="Products I designed, built and shipped through my studio, Roha Labs."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.06}>
            <Card p={p} />
          </Reveal>
        ))}
      </div>
      <Reveal>
        <a
          href={person.links.rohaWork}
          target="_blank"
          rel="noreferrer"
          className="group mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line-2 bg-panel p-6 transition-colors hover:border-violet/50 sm:flex-row sm:items-center md:p-8"
        >
          <div>
            <p className="text-xl font-semibold md:text-2xl">30+ more products on Roha Labs</p>
            <p className="mt-1 text-muted">Telecom, health, education, fintech, hospitality and developer tools — with full case studies.</p>
          </div>
          <span className="bg-gradient-brand inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-3 font-medium text-ink transition-transform group-hover:-translate-y-0.5">
            See all work <ArrowUpRight />
          </span>
        </a>
      </Reveal>
    </section>
  );
}

/* ── Experience ──────────────────────────────────────────────── */
export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-5 py-24 md:px-8 md:py-32">
      <SectionHead
        index="03"
        eyebrow="Experience"
        title={
          <>
            Where I&apos;ve <span className="font-serif font-normal italic text-gradient">worked</span>.
          </>
        }
      />
      <ol className="space-y-4">
        {experience.map((c, i) => (
          <li key={c.company}>
            <Reveal delay={i * 0.04}>
              <article className="rounded-3xl border border-line bg-panel p-6 md:p-7">
                <header className="flex items-center gap-4">
                  <span className="bg-gradient-brand grid size-11 shrink-0 place-items-center rounded-xl font-semibold text-ink">
                    {c.initials}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{c.company}</h3>
                    <p className="font-mono text-xs text-faint">{c.period}</p>
                  </div>
                </header>
                <ol className="mt-5 ml-5 space-y-5 border-l border-line-2 pl-6">
                  {c.roles.map((r) => (
                    <li key={r.title} className="relative">
                      <span aria-hidden className="absolute -left-[30px] top-1.5 size-2.5 rounded-full border-2 border-cyan bg-ink" />
                      <h4 className="font-medium">{r.title}</h4>
                      <p className="font-mono text-xs text-cyan">{r.period}</p>
                      <p className="mt-1.5 text-muted">{r.summary}</p>
                    </li>
                  ))}
                </ol>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ── Contact + footer ────────────────────────────────────────── */
export function Contact() {
  return (
    <section id="contact" className="px-5 pb-12 pt-8 md:px-8">
      <Reveal>
        <div className="relative mx-auto max-w-[90rem] overflow-hidden rounded-[2rem] border border-line-2 px-6 py-20 text-center md:py-24">
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/20 blur-[130px]" />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl text-4xl font-semibold leading-[1.05] md:text-6xl">
              Let&apos;s <span className="font-serif font-normal italic text-gradient">work together</span>.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg text-muted">
              Open to senior and lead engineering roles, and to building something new.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a href={`mailto:${person.email}`} className="bg-gradient-brand rounded-full px-7 py-3.5 font-medium text-ink transition-transform hover:-translate-y-0.5">
                {person.email}
              </a>
              <a href={person.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line-2 px-5 py-3.5 font-medium hover:bg-white/5">
                LinkedIn <ArrowUpRight />
              </a>
              <a href={person.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line-2 px-5 py-3.5 font-medium hover:bg-white/5">
                GitHub <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
      <footer className="mx-auto mt-10 flex max-w-[90rem] items-center justify-between gap-4 text-sm text-faint">
        <a href="#top" className="text-2xl" aria-label="Back to top">
          <Logo />
        </a>
        <p>© 2026 {person.name} · {person.location}</p>
      </footer>
    </section>
  );
}
