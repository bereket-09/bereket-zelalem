import Image from "next/image";
import type { ReactNode } from "react";

/** The BZ mark — Pacifico, B in the foreground, Z in the brand gradient. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-logo leading-none tracking-wide ${className}`}>
      <span className="text-fg">B</span>
      <span className="text-gradient">Z</span>
    </span>
  );
}

export function SectionHead({
  index,
  eyebrow,
  title,
  lead,
  align = "left",
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <div className={`mb-10 md:mb-12 ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <p className={`eyebrow flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        <span className="text-accent2">{index}</span>
        <span className="h-px w-8 bg-line-2" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">{title}</h2>
      {lead && <p className="mt-4 text-lg leading-relaxed text-muted">{lead}</p>}
    </div>
  );
}

export function Chip({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "accent" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[0.7rem] leading-none ${
        tone === "accent"
          ? "border-accent/30 bg-accent/10 text-accent"
          : "border-line bg-white/[0.03] text-muted"
      }`}
    >
      {children}
    </span>
  );
}

/** A screenshot shown inside a minimal browser window. */
export function Frame({
  src,
  alt,
  pos = "top left",
  phone = false,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
  ratio = "aspect-[16/10]",
}: {
  src: string;
  alt: string;
  pos?: string;
  phone?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  ratio?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-line-2 bg-panel shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-line bg-panel-2 px-3 py-2" aria-hidden>
        <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="size-2.5 rounded-full bg-[#28c840]/80" />
      </div>
      <div className={`relative ${ratio} ${phone ? "bg-gradient-to-br from-accent/20 via-panel to-accent2/10" : "bg-ink-2"}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={phone ? "object-contain p-4" : "object-cover"}
          style={phone ? undefined : { objectPosition: pos }}
        />
      </div>
    </div>
  );
}

export function ArrowUpRight({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}
