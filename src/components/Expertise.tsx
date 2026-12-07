import { expertise, type Expertise as Item } from "@/content/profile";
import { stackMarquee } from "@/content/work";
import { Reveal } from "./Reveal";
import { Chip, SectionHead } from "./ui";

const Icon = ({ d }: { d: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {d}
  </svg>
);

const icons: Record<string, React.ReactNode> = {
  backend: <Icon d={<><rect x="3" y="4" width="18" height="6" rx="1.5" /><rect x="3" y="14" width="18" height="6" rx="1.5" /><path d="M7 7h.01M7 17h.01" /></>} />,
  telecom: <Icon d={<><path d="M4.9 16.1a10 10 0 0 1 0-8.2M19.1 7.9a10 10 0 0 1 0 8.2M8 14a5 5 0 0 1 0-4M16 10a5 5 0 0 1 0 4" /><circle cx="12" cy="12" r="1.5" /></>} />,
  ai: <Icon d={<><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /><rect x="7" y="7" width="10" height="10" rx="2" /><path d="M10 10h4v4h-4z" /></>} />,
  fullstack: <Icon d={<><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 8h18M8 21h8" /></>} />,
  mobile: <Icon d={<><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18h2" /></>} />,
  devops: <Icon d={<><path d="M12 2 3 7v10l9 5 9-5V7z" /><path d="m3 7 9 5 9-5M12 12v10" /></>} />,
  lead: <Icon d={<><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0" /><circle cx="17" cy="9" r="2.5" /><path d="M15.5 14.5A5 5 0 0 1 21 19" /></>} />,
  delivery: <Icon d={<><path d="M9 11l3 3 8-8" /><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" /></>} />,
};

function Card({ item, i }: { item: Item; i: number }) {
  const big = item.size === "lg";
  return (
    <Reveal delay={(i % 4) * 0.06} className={big ? "md:col-span-2" : ""}>
      <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-panel p-7 transition-colors duration-300 hover:border-line-2 md:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-violet/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        />
        <div className="relative">
          <div className="grid size-11 place-items-center rounded-xl border border-line-2 bg-gradient-to-br from-violet/20 to-cyan/10 text-cyan">
            {icons[item.id]}
          </div>
          <h3 className={`mt-6 font-semibold ${big ? "text-2xl md:text-3xl" : "text-xl"}`}>{item.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{item.line}</p>
          <ul className={`mt-5 space-y-2 ${big ? "md:columns-1" : ""}`}>
            {item.points.map((p) => (
              <li key={p} className="flex gap-2.5 text-sm text-fg/85">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-cyan" />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {item.tags.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Marquee() {
  const row = [...stackMarquee, ...stackMarquee];
  return (
    <div className="mask-fade-x relative overflow-hidden border-y border-line py-6" aria-label="Technologies I work with">
      <div className="animate-marquee flex w-max gap-10 pr-10">
        {row.map((t, i) => (
          <span key={`${t}-${i}`} className="flex items-center gap-10 whitespace-nowrap font-mono text-sm text-faint">
            {t}
            <span className="size-1 rounded-full bg-line-2" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Expertise() {
  return (
    <section id="expertise" className="relative mx-auto max-w-[90rem] px-5 py-28 md:px-8 md:py-36">
      <SectionHead
        index="01"
        eyebrow="What I do"
        title={
          <>
            One engineer, <span className="font-serif font-normal italic text-gradient">the whole stack</span> — and
            the team around it.
          </>
        }
        lead="Backend architecture, AI, web, mobile, DevOps and the telecom core — plus the leadership to run it across regions and the delivery discipline to ship it."
      />
      <div className="grid gap-4 md:grid-cols-4">
        {expertise.map((item, i) => (
          <Card key={item.id} item={item} i={i} />
        ))}
      </div>
    </section>
  );
}
