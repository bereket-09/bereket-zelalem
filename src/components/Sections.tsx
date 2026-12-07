import { caseStudy, education, experience, leadership, person } from "@/content/profile";
import { Reveal } from "./Reveal";
import { ArrowUpRight, Chip, Logo, SectionHead } from "./ui";

/* ── iBEX case study ─────────────────────────────────────────── */
export function CaseStudy() {
  return (
    <section className="relative mx-auto max-w-[90rem] px-5 py-28 md:px-8 md:py-36">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-line-2 bg-panel p-8 md:p-14">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="bg-grid absolute inset-0 opacity-50" />
            <div className="absolute -right-32 -top-32 size-[30rem] rounded-full bg-amber/10 blur-[110px]" />
            <div className="absolute -bottom-40 -left-20 size-[28rem] rounded-full bg-violet/15 blur-[110px]" />
          </div>
          <div className="relative grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="eyebrow flex items-center gap-3">
                <span className="text-amber">★</span>
                {caseStudy.eyebrow}
              </p>
              <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">{caseStudy.title}</h2>
              <ol className="mt-8 space-y-4">
                {caseStudy.story.map((s, i) => (
                  <li key={s} className="flex gap-4 leading-relaxed text-muted">
                    <span className="mt-0.5 font-mono text-xs text-amber">0{i + 1}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap gap-1.5">
                {caseStudy.stack.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
                {caseStudy.facts.map((f) => (
                  <div key={f.k} className="bg-ink-2/90 p-5">
                    <dt className="eyebrow">{f.k}</dt>
                    <dd className="mt-2 font-medium leading-snug">{f.v}</dd>
                  </div>
                ))}
              </dl>
              <div className="rounded-2xl border border-line bg-ink-2/90 p-5">
                <p className="eyebrow">Request path I architected</p>
                <ol className="mt-4 space-y-2">
                  {caseStudy.flow.map((step, i) => (
                    <li key={step} className="flex items-center gap-3">
                      <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-line-2 bg-panel-2 font-mono text-[0.65rem] text-cyan">
                        {i + 1}
                      </span>
                      <span className="text-sm">{step}</span>
                      {i < caseStudy.flow.length - 1 && <span className="ml-auto font-mono text-xs text-faint">↓</span>}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ── Global leadership ───────────────────────────────────────── */
export function Leadership() {
  return (
    <section id="leadership" className="relative overflow-hidden border-y border-line bg-ink-2/60 py-28 md:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan/50 to-transparent" />
      </div>
      <div className="relative mx-auto max-w-[90rem] px-5 md:px-8">
        <SectionHead
          index="04"
          eyebrow={`${leadership.role} · ${leadership.company}`}
          title={
            <>
              Leading <span className="font-serif font-normal italic text-gradient">around the clock</span>, across three
              regions.
            </>
          }
          lead={leadership.intro}
        />

        <div className="grid gap-4 md:grid-cols-3">
          {leadership.regions.map((r, i) => (
            <Reveal key={r.code} delay={i * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-line bg-panel p-7">
                <div aria-hidden className="absolute -right-10 -top-10 size-40 rounded-full bg-cyan/10 blur-2xl transition-opacity group-hover:opacity-100" />
                <p className="relative font-mono text-5xl font-semibold tracking-tight text-gradient">{r.code}</p>
                <p className="relative mt-4 font-medium">{r.name}</p>
                <p className="relative mt-1 text-sm text-muted">{r.note}</p>
                <p className="relative mt-6 flex items-center gap-2 font-mono text-xs text-mint">
                  <span className="animate-pulse-dot size-1.5 rounded-full bg-mint" /> On call · 24/7
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <div className="h-full rounded-3xl border border-line bg-panel p-7 md:p-8">
              <p className="eyebrow">What I run</p>
              <ul className="mt-5 space-y-3">
                {leadership.run.map((x) => (
                  <li key={x} className="flex gap-3 text-fg/90">
                    <svg viewBox="0 0 24 24" className="mt-1 size-4 shrink-0 text-cyan" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
                      <path d="m5 12.5 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-3xl border border-line bg-panel p-7 md:p-8">
              <p className="eyebrow">Core-network domains I support</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {leadership.domains.map((d) => (
                  <span key={d} className="rounded-xl border border-line-2 bg-white/[0.03] px-3 py-2 font-mono text-sm">
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Experience ──────────────────────────────────────────────── */
export function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-5 py-28 md:px-8 md:py-36">
      <SectionHead
        index="05"
        eyebrow="Experience"
        title={
          <>
            Where I&apos;ve <span className="font-serif font-normal italic text-gradient">built and led</span>.
          </>
        }
        lead={education}
      />
      <ol className="space-y-5">
        {experience.map((c, i) => (
          <li key={c.company}>
            <Reveal delay={i * 0.04}>
              <article className="rounded-3xl border border-line bg-panel p-6 transition-colors hover:border-line-2 md:p-8">
                <header className="flex flex-wrap items-center gap-4">
                  <span className="bg-gradient-brand grid size-12 shrink-0 place-items-center rounded-2xl font-semibold text-ink">
                    {c.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl font-semibold">{c.company}</h3>
                    <p className="font-mono text-xs text-faint">
                      {c.period}
                      {c.place ? ` · ${c.place}` : ""}
                    </p>
                  </div>
                  {c.roles.length > 1 && <Chip tone="accent">{c.roles.length} roles</Chip>}
                </header>
                <ol className="relative mt-6 ml-6 space-y-7 border-l border-line-2 pl-7">
                  {c.roles.map((r) => (
                    <li key={r.title} className="relative">
                      <span aria-hidden className="absolute -left-[33px] top-1.5 size-2.5 rounded-full border-2 border-cyan bg-ink" />
                      <p className="font-mono text-xs text-cyan">{r.period}</p>
                      <h4 className="mt-1 text-lg font-medium">{r.title}</h4>
                      <p className="mt-2 leading-relaxed text-muted">{r.summary}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {r.tags.map((t) => (
                          <Chip key={t}>{t}</Chip>
                        ))}
                      </div>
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
    <section id="contact" className="relative overflow-hidden px-5 pb-16 pt-12 md:px-8">
      <Reveal>
        <div className="relative mx-auto max-w-[90rem] overflow-hidden rounded-[2rem] border border-line-2 px-6 py-20 text-center md:py-28">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/20 blur-[130px]" />
            <div className="bg-grid absolute inset-0 opacity-40" />
          </div>
          <div className="relative">
            <p className="eyebrow">06 · What&apos;s next</p>
            <h2 className="mx-auto mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] md:text-7xl">
              Let&apos;s build something that <span className="font-serif font-normal italic text-gradient">has to work</span>.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
              Hiring a senior or lead engineer, need a telecom or AI platform built, or want a team that runs it 24/7? My
              inbox is open.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${person.email}`}
                className="bg-gradient-brand inline-flex items-center gap-2 rounded-full px-7 py-4 font-medium text-ink transition-transform hover:-translate-y-0.5"
              >
                {person.email}
              </a>
              <a href={person.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line-2 px-6 py-4 font-medium hover:bg-white/5">
                LinkedIn <ArrowUpRight />
              </a>
              <a href={person.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line-2 px-6 py-4 font-medium hover:bg-white/5">
                GitHub <ArrowUpRight />
              </a>
              <a href={person.links.roha} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line-2 px-6 py-4 font-medium hover:bg-white/5">
                Roha Labs <ArrowUpRight />
              </a>
            </div>
            <p className="mt-8 font-mono text-xs text-faint">
              {person.location} · {person.timezone}
            </p>
          </div>
        </div>
      </Reveal>

      <footer className="mx-auto mt-14 flex max-w-[90rem] flex-col items-center justify-between gap-4 border-t border-line pt-8 text-sm text-faint md:flex-row">
        <a href="#top" className="text-2xl" aria-label="Back to top">
          <Logo />
        </a>
        <p>Designed &amp; built by {person.name} · © 2026</p>
        <p className="font-mono text-xs">Next.js · Tailwind · Motion</p>
      </footer>
    </section>
  );
}
