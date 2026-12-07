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
  "Team Lead",
  "AI-focused Full-Stack Developer",
  "Mobile App Developer",
  "Telecom & VAS Specialist",
  "DevOps & Infrastructure",
];

export const stats = [
  { value: "5+", label: "Years in production software" },
  { value: "30+", label: "Products shipped" },
  { value: "24/7", label: "International team lead" },
  { value: "Millions", label: "Transactions served daily" },
];

export const whatIDo = [
  { id: "fullstack", title: "Full-stack & mobile", line: "Web apps, dashboards and iOS / Android apps people keep using." },
  { id: "backend", title: "Backend & DevOps", line: "Scalable services and APIs, shipped with CI/CD, Kubernetes and monitoring." },
  { id: "ai", title: "AI development", line: "Assistants, agents and AI features inside real products." },
  { id: "telecom", title: "Telecom & VAS", line: "USSD, SMSC, SS7, charging and the mobile core — end to end." },
  { id: "lead", title: "Team lead & project manager", line: "Leading an international 24/7 team and delivering projects on time." },
  { id: "oss", title: "Open source", line: "Mac apps, developer tools and platforms anyone can download and use." },
];

/** The products shown on the portfolio — a handful; the rest live on Roha Labs. */
export const selectedSlugs = ["nova-sms", "devicelens", "auramed-pharmacy", "digital-campus", "termdeck", "kemer"];

export type Role = { title: string; period: string; summary: string };
export type Company = {
  company: string;
  initials: string;
  period: string;
  roles: Role[];
  /** Square logo in /public/logos; companies without one show their initials. */
  logo?: string;
  /** Logos that are a mark on transparency get a light tile. */
  logoOnLight?: boolean;
};

export const experience: Company[] = [
  {
    company: "PAiCore Technology",
    initials: "Pi",
    logo: "/logos/paicore.png",
    period: "Oct 2026 — Present",
    roles: [
      {
        title: "Team Lead",
        period: "Oct 2026 — Present",
        summary:
          "Lead an international 24/7 team of engineers and developers delivering and running telecom & VAS products for operators.",
      },
    ],
  },
  {
    company: "Infra Tech Software Services",
    initials: "IT",
    logo: "/logos/infratech.png",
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
    logo: "/logos/roha.svg",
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
    logo: "/logos/safaricom.svg",
    logoOnLight: true,
    period: "Apr 2023 — Jun 2026",
    roles: [
      {
        title: "Manager — Digital Channels Development & Operations",
        period: "Feb 2026 — Jun 2026",
        summary:
          "Managed the digital channels team, delivering the mobile apps, media apps, websites and other digital solutions Safaricom needed.",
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
  {
    company: "Tikus Delivery",
    initials: "TD",
    period: "Apr 2022 — Jun 2022",
    logo: "/logos/tikus.png",
    roles: [
      {
        title: "Quality Assurance & Release Engineer",
        period: "Apr 2022 — Jun 2022",
        summary: "Owned testing, release quality and deployments for the Tikus delivery platform.",
      },
    ],
  },
];

export const roha = (slug: string) => `https://rohalabs.pro.et/work/${slug}`;
