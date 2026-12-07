import Image from "next/image";
import type { ReactNode } from "react";
import { bio, education, experience, person, roha, selectedSlugs, skills, whatIDo, type Company } from "@/content/profile";
import { projects, type Project } from "@/content/work";
import { Reveal } from "./Reveal";
import { ArrowUpRight, Chip, Frame, Logo, SectionHead } from "./ui";

/* ── Experience ──────────────────────────────────────────────── */
function CompanyMark({ c }: { c: Company }) {
  return c.logo ? (
    <span
      className={`relative block size-12 overflow-hidden rounded-2xl border border-line-2 ring-8 ring-ink ${c.logoOnLight ? "bg-white" : "bg-panel-2"}`}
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
    <span className="bg-gradient-brand grid size-12 place-items-center rounded-2xl font-semibold text-ink ring-8 ring-ink">
      {c.initials}
    </span>
  );
}

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHead
        index="01"
        eyebrow="Experience"
        title={
          <>
            Where I&apos;ve <span className="font-serif text-[1.15em] font-normal italic text-accent2">worked.</span>
          </>
        }
        lead="Telecom operators, product teams and my own studio — from writing the code to leading the people who run it."
      />

      <ol className="relative">
        {/* the spine */}
        <span
          aria-hidden
          className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-accent via-line-2 to-transparent lg:left-[232px]"
        />
        {experience.map((c, i) => {
          const current = c.period.includes("Present");
          return (
            <li key={c.company} className="relative grid grid-cols-[48px_1fr] gap-x-5 pb-6 last:pb-0 lg:grid-cols-[184px_48px_1fr] lg:gap-x-6">
              <div className="hidden pt-7 text-right lg:block">
                <p className={`font-mono text-sm ${current ? "text-accent2" : "text-muted"}`}>{c.period}</p>
                {c.place && <p className="mt-1.5 text-xs text-faint">{c.place}</p>}
              </div>

              <div className="pt-5">
                <CompanyMark c={c} />
              </div>

              <Reveal delay={i * 0.04}>
                <article
                  className={`group relative overflow-hidden rounded-3xl border bg-panel p-6 transition-colors md:p-8 ${
                    current ? "border-accent/25 hover:border-accent/50" : "border-line hover:border-line-2"
                  }`}
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <header className="relative flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-xl font-semibold md:text-2xl">{c.company}</h3>
                    {current && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/30 bg-mint/10 px-2.5 py-0.5 font-mono text-[0.68rem] text-mint">
                        <span className="animate-pulse-dot size-1.5 rounded-full bg-mint" />
                        Now
                      </span>
                    )}
                    <p className="w-full font-mono text-xs text-faint lg:hidden">
                      {c.period}
                      {c.place && ` · ${c.place}`}
                    </p>
                  </header>

                  <ol className={`relative mt-5 space-y-6 ${c.roles.length > 1 ? "border-l border-dashed border-line-2 pl-6" : ""}`}>
                    {c.roles.map((r, j) => (
                      <li key={r.title} className="relative">
                        {c.roles.length > 1 && (
                          <span
                            aria-hidden
                            className={`absolute -left-[29px] top-1.5 size-2.5 rounded-full border-2 ${j === 0 ? "border-accent bg-accent" : "border-line-2 bg-ink"}`}
                          />
                        )}
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <h4 className="text-lg font-medium text-fg">{r.title}</h4>
                          {c.roles.length > 1 && <p className="font-mono text-xs text-accent2">{r.period}</p>}
                        </div>
                        <p className="mt-2 max-w-3xl leading-relaxed text-muted">{r.summary}</p>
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
          );
        })}
      </ol>
    </section>
  );
}

/* ── Selected work — an editorial bento, not a grid of thumbnails ── */
const bySlug = (s: string) => projects.find((p) => p.slug === s) as Project;
const shot = (p: Project, src: string) => p.images.find((i) => i.src.endsWith(src)) ?? p.images[0];

function Meta({ n, p }: { n: number; p: Project }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-serif text-2xl italic text-accent2">{String(n).padStart(2, "0")}</span>
      <span className="h-px w-6 bg-line-2" aria-hidden />
      <span className="font-mono text-[0.68rem] uppercase tracking-wider text-faint">{p.industry}</span>
    </div>
  );
}

function Tile({ p, className = "", children }: { p: Project; className?: string; children: ReactNode }) {
  return (
    <a
      href={roha(p.slug)}
      target="_blank"
      rel="noreferrer"
      aria-label={`${p.name} — case study on Roha Labs`}
      className={`group relative block h-full overflow-hidden rounded-3xl border border-line bg-panel transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-accent/40 ${className}`}
    >
      {children}
      <span className="absolute right-5 top-5 z-20 grid size-9 place-items-center rounded-full border border-line-2 bg-ink/70 text-faint backdrop-blur transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
        <ArrowUpRight />
      </span>
    </a>
  );
}

function Title({ p, big = false }: { p: Project; big?: boolean }) {
  return (
    <>
      <h3 className={`mt-3 font-semibold leading-tight ${big ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"}`}>{p.name}</h3>
      <p className={`mt-2 text-muted ${big ? "max-w-sm text-lg" : "text-sm"}`}>{p.tagline ?? p.kind}</p>
    </>
  );
}

/** Full-bleed screenshot with the title laid over a fade. */
function CoverTile({ p, n, src, className = "" }: { p: Project; n: number; src: string; className?: string }) {
  const s = shot(p, src);
  return (
    <Tile p={p} className={`min-h-[300px] lg:min-h-0 ${className}`}>
      <Image
        src={s.src}
        alt={s.alt}
        fill
        sizes="(min-width: 1024px) 33vw, 100vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        style={{ objectPosition: s.pos ?? "top left" }}
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/0" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <Meta n={n} p={p} />
        <Title p={p} />
      </div>
    </Tile>
  );
}

/** Text on the left, a tilted window sliding in from the right. */
function WideTile({ p, n, src, className = "" }: { p: Project; n: number; src: string; className?: string }) {
  const s = shot(p, src);
  return (
    <Tile p={p} className={`min-h-[300px] lg:min-h-0 ${className}`}>
      <div aria-hidden className="absolute -left-16 -top-16 size-60 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative z-10 flex h-full max-w-[19rem] flex-col justify-end p-6 md:p-7">
        <Meta n={n} p={p} />
        <Title p={p} />
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.stack.slice(0, 3).map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-16 -right-10 hidden w-[58%] rotate-[-3deg] transition-transform duration-700 group-hover:-translate-y-3 group-hover:rotate-[-1deg] sm:block">
        <Frame src={s.src} alt={s.alt} pos={s.pos} sizes="460px" />
      </div>
    </Tile>
  );
}

export function Work() {
  const list = selectedSlugs.map(bySlug).filter(Boolean);
  const [nova, devicelens, auramed, campus, xterm, kemer] = list;
  const mobile = shot(campus, "ddu-mobile.webp");

  return (
    <section id="work" className="relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <SectionHead
        index="02"
        eyebrow="Selected work"
        title={
          <>
            Things I&apos;ve <span className="font-serif text-[1.15em] font-normal italic text-accent2">built.</span>
          </>
        }
        lead="A few products I designed, built and shipped through my studio, Roha Labs — click any of them for the full case study."
      />

      <div className="grid gap-5 lg:auto-rows-[300px] lg:grid-cols-6 lg:gap-6">
        {/* 01 — feature: two overlapping windows */}
        <Reveal className="lg:col-span-4 lg:row-span-2">
          <Tile p={nova} className="min-h-[520px] lg:min-h-0">
            <div aria-hidden className="absolute -right-24 -top-24 size-96 rounded-full bg-accent/20 blur-[110px]" />
            <div aria-hidden className="bg-grid mask-fade-b absolute inset-0 opacity-40" />
            <div className="relative z-10 p-7 md:p-9">
              <Meta n={1} p={nova} />
              <Title p={nova} big />
              <div className="mt-5 flex flex-wrap gap-1.5">
                {nova.stack.slice(0, 5).map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            </div>
            <div className="absolute bottom-10 left-6 w-[44%] rotate-[4deg] transition-transform duration-700 group-hover:rotate-[2deg] md:left-9">
              <Frame src={shot(nova, "nova-sms-fraud.webp").src} alt={shot(nova, "nova-sms-fraud.webp").alt} sizes="340px" />
            </div>
            <div className="absolute -bottom-12 -right-8 w-[68%] rotate-[-3deg] transition-transform duration-700 group-hover:-translate-y-3 group-hover:rotate-[-1deg]">
              <Frame src={shot(nova, "nova-sms-routing.webp").src} alt={shot(nova, "nova-sms-routing.webp").alt} sizes="520px" />
            </div>
          </Tile>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-2">
          <CoverTile p={devicelens} n={2} src="devicelens-live-activity.webp" />
        </Reveal>
        <Reveal delay={0.12} className="lg:col-span-2">
          <CoverTile p={auramed} n={3} src="auramed-pos.webp" />
        </Reveal>

        {/* 04 — tall: portal window with the phone app floating over it */}
        <Reveal className="lg:col-span-2 lg:row-span-2">
          <Tile p={campus} className="min-h-[520px] lg:min-h-0">
            <div aria-hidden className="absolute -bottom-24 -left-20 size-72 rounded-full bg-accent2/15 blur-[90px]" />
            <div className="relative z-10 p-6 md:p-7">
              <Meta n={4} p={campus} />
              <Title p={campus} />
            </div>
            <div className="absolute -right-24 bottom-24 w-[115%] rotate-[3deg] transition-transform duration-700 group-hover:rotate-[1deg]">
              <Frame src={shot(campus, "ddu-portal-ask.webp").src} alt={shot(campus, "ddu-portal-ask.webp").alt} sizes="420px" />
            </div>
            <div className="animate-float absolute bottom-6 left-7 w-[36%]">
              <div className="-rotate-6 overflow-hidden rounded-[1.4rem] border-4 border-panel-2 bg-ink-2 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)]">
                <div className="relative aspect-[9/19]">
                  <Image src={mobile.src} alt={mobile.alt} fill sizes="140px" className="object-cover object-top" />
                </div>
              </div>
            </div>
          </Tile>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-4">
          <WideTile p={xterm} n={5} src="termdeck-terminal.webp" />
        </Reveal>
        <Reveal delay={0.12} className="lg:col-span-4">
          <WideTile p={kemer} n={6} src="kemer-teacher-overview.webp" />
        </Reveal>
      </div>

      <Reveal>
        <a
          href={person.links.rohaWork}
          target="_blank"
          rel="noreferrer"
          className="group mt-5 flex flex-col items-start justify-between gap-4 overflow-hidden rounded-3xl lg:mt-6 border border-line-2 bg-panel p-6 transition-colors hover:border-accent/50 sm:flex-row sm:items-center md:p-8"
        >
          <div>
            <p className="text-xl font-semibold md:text-2xl">
              30+ more products on <span className="text-gradient">Roha Labs</span>
            </p>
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

/* ── About & skills ──────────────────────────────────────────── */
const stats = [
  { value: "5+", label: "years shipping production software" },
  { value: "30+", label: "products built & shipped" },
  { value: "24/7", label: "international team I lead" },
  { value: "Millions", label: "of transactions a day on platforms I built" },
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHead
        index="03"
        eyebrow="About"
        title={
          <>
            A bit about <span className="font-serif text-[1.15em] font-normal italic text-accent2">me.</span>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
        <Reveal className="h-full">
          <div className="relative h-full overflow-hidden rounded-3xl border border-line bg-panel p-7 md:p-9">
            <div aria-hidden className="absolute -left-20 -top-20 size-64 rounded-full bg-accent/10 blur-3xl" />
            <div className="relative space-y-4 text-lg leading-relaxed text-muted">
              {bio.map((b) => (
                <p key={b.slice(0, 24)}>{b}</p>
              ))}
            </div>
            <ul className="relative mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {whatIDo.map((w) => (
                <li key={w} className="flex items-center gap-3 text-fg">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent" aria-hidden>
                    <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="h-full">
              <div className="flex h-full min-h-36 flex-col justify-between rounded-3xl border border-line bg-panel p-6">
                <p className="text-gradient text-4xl font-semibold md:text-5xl">{s.value}</p>
                <p className="mt-3 text-sm text-muted">{s.label}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.24} className="sm:col-span-2">
            <div className="flex items-center gap-4 rounded-3xl border border-line bg-panel p-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-line-2 bg-panel-2 text-accent" aria-hidden>
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10 12 5 2 10l10 5 10-5Z" />
                  <path d="M6 12v5c3 2 9 2 12 0v-5" />
                </svg>
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-faint">Education</p>
                <p className="mt-1 font-medium">{education.degree}</p>
                <p className="text-sm text-muted">{education.school}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* toolbox */}
      <div className="mt-16 flex items-end justify-between gap-4">
        <h3 className="text-2xl font-semibold md:text-3xl">Toolbox</h3>
        <p className="hidden font-mono text-xs text-faint sm:block">what I reach for, day to day</p>
      </div>
      <div className="mt-6 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={(i % 3) * 0.06} className="bg-ink-2">
            <div className="h-full p-6 md:p-7">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent2">
                <span className="size-1.5 rounded-full bg-accent" aria-hidden />
                {g.group}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {g.items.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-line bg-white/[0.03] px-2.5 py-1.5 text-sm text-fg/90 transition-colors hover:border-accent/40 hover:text-accent2"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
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
