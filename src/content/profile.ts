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

/** Short bio for the About section. */
export const bio = [
  "I'm a senior full-stack developer and international 24/7 team lead with 5+ years of shipping production software — from carrier-grade telecom platforms at Safaricom to the 30+ products I've built through Roha Labs.",
  "I work across the whole stack: backend and architecture, web and mobile apps, AI features, DevOps and the telecom core. I also manage teams and projects, and contribute to open source.",
];

export const whatIDo = [
  "Full-stack & mobile apps",
  "Backend, APIs & architecture",
  "AI development",
  "Telecom & VAS engineering",
  "Team lead & project management",
  "DevOps & cloud infrastructure",
];

export const education = {
  degree: "B.Sc. Computer Science",
  school: "Dire Dawa University",
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "Java", "JavaScript", "Python", "PHP", "Dart", "Swift", "Go"] },
  { group: "Backend", items: ["Spring Boot", "Node.js", "NestJS", "Express", "Laravel", "Kafka", "REST & GraphQL"] },
  { group: "Frontend & mobile", items: ["React", "Next.js", "Angular", "Tailwind", "Flutter", "React Native", "SwiftUI"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "ClickHouse", "Oracle"] },
  { group: "Cloud & DevOps", items: ["Docker", "Kubernetes", "AWS", "GitLab CI", "ArgoCD", "Grafana", "OpenTelemetry"] },
  { group: "Telecom & AI", items: ["USSD", "SMSC / SMPP", "SS7", "Diameter", "4G / 5G core", "Claude API", "LLM agents"] },
];

/** The products shown on the portfolio — a handful; the rest live on Roha Labs. */
export const selectedSlugs = ["nova-sms", "devicelens", "auramed-pharmacy", "digital-campus", "rohaxterm", "kemer"];

export type Role = { title: string; period: string; summary: string; tags: string[] };
export type Company = {
  company: string;
  initials: string;
  period: string;
  place?: string;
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
          "Lead an international 24/7 team of engineers and developers that deploys, runs and supports telecom & VAS products for operators — installations, incident response and client projects across the core network.",
        tags: ["Team lead", "24/7 operations", "USSD", "SMSC", "SS7", "4G / 5G"],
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
        summary:
          "Design and build scalable backend services and APIs, and integrate them with internal and partner systems — with a focus on performance, security and clean architecture.",
        tags: ["Node.js", "Spring Boot", "PostgreSQL", "Kubernetes"],
      },
    ],
  },
  {
    company: "Roha Labs",
    initials: "RL",
    logo: "/logos/roha.svg",
    period: "2024 — Present",
    place: "rohalabs.pro.et",
    roles: [
      {
        title: "Founder & Lead Engineer",
        period: "2024 — Present",
        summary:
          "Run a software studio that designs, builds and ships products end to end — 30+ products across telecom, health, education, fintech and hospitality, plus native Mac apps.",
        tags: ["Product", "Architecture", "Next.js", "AI", "Swift"],
      },
    ],
  },
  {
    company: "Safaricom Ethiopia",
    initials: "S",
    logo: "/logos/safaricom.svg",
    logoOnLight: true,
    period: "Apr 2023 — Jun 2026",
    place: "Addis Ababa",
    roles: [
      {
        title: "Manager — Digital Channels Development & Operations",
        period: "Feb 2026 — Jun 2026",
        summary:
          "Managed the digital channels team, delivering the mobile apps, media apps, websites and other digital solutions Safaricom needed — and drove CI/CD and DevOps practice across projects.",
        tags: ["Management", "Mobile apps", "Web", "DevOps"],
      },
      {
        title: "VAS Systems Engineer / Developer",
        period: "Sep 2024 — Feb 2026",
        summary:
          "Architected and led the iBEX and iNJERA platforms from the ground up — carrier-grade USSD, messaging and real-time charging handling millions of transactions a day, recognised by Safaricom's leadership.",
        tags: ["Architecture", "Java", "Spring Boot", "USSD", "Charging"],
      },
      {
        title: "VAS Developer — Graduate Management Trainee",
        period: "Apr 2023 — Sep 2024",
        summary: "Built and operated value-added services — USSD, SMS and partner integrations — alongside the core network team.",
        tags: ["VAS", "Java", "Node.js"],
      },
    ],
  },
  {
    company: "Dev Corner ET & Cloud Counselage",
    initials: "DC",
    period: "Sep 2022 — Jun 2023",
    place: "Addis Ababa · Remote (US)",
    roles: [
      {
        title: "Full-Stack Developer",
        period: "Sep 2022 — Jun 2023",
        summary: "Built full-stack web applications with Angular, React and Node.js for local and international clients.",
        tags: ["Angular", "React", "Node.js", "MERN"],
      },
    ],
  },
  {
    company: "Tikus Delivery",
    initials: "TD",
    logo: "/logos/tikus.png",
    period: "Apr 2022 — Jun 2022",
    roles: [
      {
        title: "Quality Assurance & Release Engineer",
        period: "Apr 2022 — Jun 2022",
        summary: "Owned testing, release quality and deployments for the Tikus delivery platform.",
        tags: ["QA", "Releases", "CI/CD"],
      },
    ],
  },
];

export const roha = (slug: string) => `https://rohalabs.pro.et/work/${slug}`;
