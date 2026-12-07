import Image from "next/image";
import { experience, person, roha, selectedSlugs, whatIDo } from "@/content/profile";
import { projects, type Project } from "@/content/work";
import { Reveal } from "./Reveal";
import { ArrowUpRight, Logo, SectionHead } from "./ui";

/* ── What I do ───────────────────────────────────────────────── */
export function WhatIDo() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHead
        index="01"
        eyebrow="About"
        title="What I do."
        lead="I design, build and run software end to end — and lead the people who keep it running."
      />
      <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {whatIDo.map((w, i) => (
          <Reveal key={w.id} delay={(i % 3) * 0.06} className="bg-ink-2">
            <div className="h-full p-7">
              <p className="font-mono text-xs text-accent2">0{i + 1}</p>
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
      <div className={`relative aspect-[16/10] overflow-hidden ${shot.phone ? "bg-gradient-to-br from-accent/20 via-panel to-accent2/10" : "bg-ink-2"}`}>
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
          <ArrowUpRight className="size-4 text-faint transition-colors group-hover:text-accent2" />
        </h3>
        <p className="mt-1.5 text-sm text-muted">{p.tagline ?? p.kind}</p>
      </div>
    </a>
  );
}

export function Work() {
  const list = selectedSlugs.map((s) => projects.find((p) => p.slug === s)).filter(Boolean) as Project[];
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHead
        index="02"
        eyebrow="Selected work"
        title="Selected work."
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
          className="group mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line-2 bg-panel p-6 transition-colors hover:border-accent/50 sm:flex-row sm:items-center md:p-8"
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
    <section id="experience" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHead
        index="03"
        eyebrow="Experience"
        title="Where I've worked."
      />
      <ol className="space-y-4">
        {experience.map((c, i) => (
          <li key={c.company}>
            <Reveal delay={i * 0.04}>
              <article className="rounded-3xl border border-line bg-panel p-6 md:p-7">
                <header className="flex items-center gap-4">
                  {c.logo ? (
                    <span
                      className={`relative size-12 shrink-0 overflow-hidden rounded-xl border border-line-2 ${c.logoOnLight ? "bg-white" : "bg-panel-2"}`}
                    >
                      <Image
                        src={c.logo}
                        alt={`${c.company} logo`}
                        fill
                        sizes="48px"
                        className={c.logoOnLight ? "object-contain p-2" : "object-cover"}
                      />
                    </span>
                  ) : (
                    <span className="bg-gradient-brand grid size-12 shrink-0 place-items-center rounded-xl font-semibold text-ink">
                      {c.initials}
                    </span>
                  )}
                  <div>
                    <h3 className="text-lg font-semibold">{c.company}</h3>
                    <p className="font-mono text-xs text-faint">{c.period}</p>
                  </div>
                </header>
                <ol className="mt-5 ml-5 space-y-5 border-l border-line-2 pl-6">
                  {c.roles.map((r) => (
                    <li key={r.title} className="relative">
                      <span aria-hidden className="absolute -left-[30px] top-1.5 size-2.5 rounded-full border-2 border-accent2 bg-ink" />
                      <h4 className="font-medium">{r.title}</h4>
                      <p className="font-mono text-xs text-accent2">{r.period}</p>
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
const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
);

const channels = [
  {
    label: "Email",
    wide: true,
    value: person.email,
    href: `mailto:${person.email}`,
    icon: <Icon><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Icon>,
  },
  {
    label: "LinkedIn",
    value: "in/bereket-zelalem",
    href: person.links.linkedin,
    icon: <Icon><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></Icon>,
  },
  {
    label: "GitHub",
    value: "bereket-09",
    href: person.links.github,
    icon: <Icon><path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5a3 3 0 0 0-.8-2.3c2.7-.3 5.6-1.3 5.6-6a4.7 4.7 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.6 2.2 5.6 2.5 5.6 2.5a4.3 4.3 0 0 0-.1 3.2A4.7 4.7 0 0 0 4.2 9c0 4.6 2.8 5.6 5.5 6a3 3 0 0 0-.8 2.3V21" /></Icon>,
  },
  {
    label: "Roha Labs",
    wide: true,
    value: "rohalabs.pro.et",
    href: person.links.roha,
    icon: <Icon><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></Icon>,
  },
];

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-12 pt-8 md:px-8">
      <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
        <Reveal className="h-full">
          <div className="relative h-full overflow-hidden rounded-3xl border border-line-2 bg-panel p-8 md:p-10">
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-accent/25 blur-[100px]" />
            <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-16 size-72 rounded-full bg-accent2/15 blur-[100px]" />
            <div className="relative">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-brand shrink-0 rounded-full p-[2px]">
                  <div className="relative size-16 overflow-hidden rounded-full bg-panel-2">
                    <Image src="/avatar.png" alt="Illustrated portrait of Bereket Zelalem" fill sizes="64px" className="object-cover object-top" />
                  </div>
                </div>
                <div>
                  <p className="font-semibold">{person.name}</p>
                  <p className="text-sm text-muted">Senior Full-Stack Developer · Team Lead · AI Developer</p>
                </div>
              </div>

              <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-3 py-1 font-mono text-xs text-mint">
                <span className="animate-pulse-dot size-1.5 rounded-full bg-mint" />
                Open to senior &amp; lead roles
              </p>
              <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-5xl">
                Let&apos;s work <span className="text-gradient">together.</span>
              </h2>
              <p className="mt-4 max-w-md text-muted">
                Hiring for a senior or lead engineering role, or have a product to build? Send me a message — I&apos;d
                like to hear about it.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${person.email}`} className="bg-gradient-brand inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5">
                  Email me <ArrowUpRight />
                </a>
                <a href={person.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line-2 px-6 py-3 font-medium hover:bg-white/5">
                  Connect on LinkedIn
                </a>
              </div>
              <p className="mt-8 font-mono text-xs text-faint">{person.location}</p>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={0.06 * i} className={`h-full ${c.wide ? "sm:col-span-2" : ""}`}>
              <a
                href={c.href}
                target={c.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                className={`group flex h-full ${c.wide ? "min-h-32" : "min-h-40"} flex-col justify-between rounded-3xl border border-line bg-panel p-6 transition-all hover:-translate-y-1 hover:border-accent/50`}
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-xl border border-line-2 bg-panel-2 text-accent">{c.icon}</span>
                  <ArrowUpRight className="size-4 text-faint transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-faint">{c.label}</p>
                  <p className="mt-1 font-medium">{c.value}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>

      <footer className="mt-12 flex items-center justify-between gap-4 border-t border-line pt-8 text-sm text-faint">
        <a href="#top" className="text-2xl" aria-label="Back to top">
          <Logo />
        </a>
        <p>© 2026 {person.name}</p>
      </footer>
    </section>
  );
}
