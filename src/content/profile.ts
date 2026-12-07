/* ─────────────────────────────────────────────────────────────
   Profile — everything about Bereket that isn't a product.
   Kept short on purpose: this is a personal portfolio. The full
   product catalogue lives on Roha Labs.
   ───────────────────────────────────────────────────────────── */

export const person = {
  name: "Bereket Zelalem",
  location: "Addis Ababa, Ethiopia",
  email: "bereketyezelalem@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/bereket-zelalem/",
    github: "https://github.com/bereket-09",
    roha: "https://rohalabs.pro.et",
    rohaWork: "https://rohalabs.pro.et/work",
  },
};

/** Rotating role line in the hero. */
export const roles = [
  "Senior Backend Engineer",
  "Team Lead · LATAM · EMEA · APAC",
  "AI-focused Full-Stack Developer",
  "Mobile App Developer",
  "Telecom & VAS Specialist",
  "DevOps & Infrastructure",
];

export const stats = [
  { value: "5+", label: "Years in production software" },
  { value: "30+", label: "Products shipped" },
  { value: "3", label: "Regions led, 24/7" },
  { value: "Millions", label: "Transactions served daily" },
];

export const whatIDo = [
  { id: "backend", title: "Backend & architecture", line: "Distributed, event-driven services built for carrier-scale load." },
  { id: "telecom", title: "Telecom & VAS", line: "USSD, SMSC, SS7, charging and the mobile core — end to end." },
  { id: "ai", title: "AI-focused development", line: "Assistants, agents and AI features inside real products." },
  { id: "fullstack", title: "Full-stack & mobile", line: "Web apps, dashboards and iOS / Android apps people keep using." },
  { id: "devops", title: "DevOps & infrastructure", line: "CI/CD, Kubernetes, observability and on-site installs." },
  { id: "lead", title: "Team leadership", line: "Leading L1/L2 engineers and developers across three regions." },
];

/** The products shown on the portfolio — a handful; the rest live on Roha Labs. */
export const selectedSlugs = ["nova-sms", "devicelens", "auramed-pharmacy", "digital-campus", "termdeck", "kemer"];

export type Role = { title: string; period: string; summary: string };
export type Company = { company: string; initials: string; period: string; roles: Role[] };

export const experience: Company[] = [
  {
    company: "PAiCore Technology",
    initials: "Pi",
    period: "Oct 2026 — Present",
    roles: [
      {
        title: "Technical Support Lead",
        period: "Oct 2026 — Present",
        summary:
          "Lead 24/7 support and delivery for telecom & VAS products across LATAM, EMEA and APAC, managing L1/L2 support engineers and developers.",
      },
    ],
  },
  {
    company: "Infra Tech Software Services",
    initials: "IT",
    period: "May 2026 — Present",
    roles: [
      {
        title: "Senior Backend Developer",
        period: "May 2026 — Present",
        summary: "Build and maintain scalable backend services, APIs and system integrations.",
      },
    ],
  },
  {
    company: "Roha Labs",
    initials: "RL",
    period: "2024 — Present",
    roles: [
      {
        title: "Founder & Lead Engineer",
        period: "2024 — Present",
        summary: "My software studio — 30+ products across 7 industries, from telecom platforms to AI and native Mac apps.",
      },
    ],
  },
  {
    company: "Safaricom Ethiopia",
    initials: "S",
    period: "Apr 2023 — Jun 2026",
    roles: [
      {
        title: "Manager — Digital Channels Development & Operations",
        period: "Feb 2026 — Jun 2026",
        summary: "Led digital channels — mobile apps, chatbots and platforms — and the engineers building them.",
      },
      {
        title: "VAS Systems Engineer / Developer",
        period: "Sep 2024 — Feb 2026",
        summary:
          "Architected and led the iBEX and iNJERA platforms — carrier-grade USSD and charging handling millions of transactions a day, recognised by Safaricom's leadership.",
      },
      {
        title: "VAS Developer — Graduate Management Trainee",
        period: "Apr 2023 — Sep 2024",
        summary: "Built and operated value-added services alongside the core network team.",
      },
    ],
  },
  {
    company: "Dev Corner ET & Cloud Counselage",
    initials: "DC",
    period: "Sep 2022 — Jun 2023",
    roles: [
      {
        title: "Full-Stack Developer",
        period: "Sep 2022 — Jun 2023",
        summary: "Full-stack web apps with Angular, React and Node.js for local and international clients.",
      },
    ],
  },
];

export const roha = (slug: string) => `https://rohalabs.pro.et/work/${slug}`;
