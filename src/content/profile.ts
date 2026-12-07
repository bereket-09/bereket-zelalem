/* ─────────────────────────────────────────────────────────────
   Profile — everything about Bereket that isn't a product.
   Sources: LinkedIn, CV, and the Roha Labs catalogue.
   No invented metrics.
   ───────────────────────────────────────────────────────────── */

export const person = {
  name: "Bereket Zelalem",
  location: "Addis Ababa, Ethiopia",
  timezone: "EAT · UTC+3 — working with teams worldwide",
  email: "bereketyezelalem@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/bereket-zelalem/",
    github: "https://github.com/bereket-09",
    roha: "https://rohalabs.pro.et",
    x: "https://twitter.com/ye_zelalem",
  },
};

/** Rotating role line in the hero. */
export const roles = [
  "Senior Backend Engineer",
  "Team Lead · LATAM · EMEA · APAC",
  "AI-focused Full-Stack Developer",
  "Mobile App Developer",
  "Solutions Architect",
  "Telecom & VAS Specialist",
  "DevOps & Infrastructure",
  "Project & Delivery Lead",
];

export const stats = [
  { value: "5+", label: "Years shipping production software" },
  { value: "30+", label: "Products designed, built & shipped" },
  { value: "100+", label: "Repositories" },
  { value: "3", label: "Global regions led, 24/7" },
  { value: "Millions", label: "Transactions served daily" },
];

export type Expertise = {
  id: string;
  title: string;
  line: string;
  points: string[];
  tags: string[];
  size?: "lg" | "md";
};

export const expertise: Expertise[] = [
  {
    id: "backend",
    size: "lg",
    title: "Backend & Architecture",
    line: "Distributed, event-driven systems built to carrier load — designed end to end, from data model to deployment.",
    points: [
      "Microservices and modular monoliths that scale horizontally",
      "Event streaming, queues and real-time pipelines",
      "Multi-tenant SaaS with RBAC, audit and per-tenant billing",
    ],
    tags: ["Java · Spring Boot", "Node.js · NestJS", "Kafka", "Redis", "PostgreSQL", "ClickHouse"],
  },
  {
    id: "telecom",
    size: "lg",
    title: "Telecom & VAS core",
    line: "The layer most engineers never touch: signalling, charging and messaging inside the mobile core.",
    points: [
      "USSD, SMSC / SMPP and SS7 / SIGTRAN gateways",
      "Online charging — OCS, DRA, Diameter Gy/Ro",
      "HLR / HSS, 4G / 5G CS & PS, SIP / IMS, roaming, interconnect",
    ],
    tags: ["USSD", "SMPP", "SS7", "Diameter", "OCS/DRA", "5G Core"],
  },
  {
    id: "ai",
    title: "AI-focused development",
    line: "LLM features that do real work inside products — not demos.",
    points: ["Assistants & agents with tool use (MCP)", "RAG, forecasting and anomaly detection"],
    tags: ["Claude API", "MCP", "Agents", "RAG"],
  },
  {
    id: "fullstack",
    title: "Full-stack web",
    line: "Fast, polished product UIs on top of solid APIs.",
    points: ["Dashboards, portals and SaaS front ends", "Design systems and accessible UI"],
    tags: ["Next.js", "React", "TypeScript", "Tailwind"],
  },
  {
    id: "mobile",
    title: "Mobile & desktop apps",
    line: "Cross-platform mobile apps and native macOS tools people keep installed.",
    points: ["iOS & Android with payments, push and offline", "Native SwiftUI / AppKit apps"],
    tags: ["Flutter", "React Native", "Capacitor", "Swift"],
  },
  {
    id: "devops",
    title: "DevOps & infrastructure",
    line: "Pipelines, clusters and observability — and on-site installs for operator clients.",
    points: ["CI/CD, GitOps and container platforms", "Metrics, tracing and alerting on every service"],
    tags: ["Docker", "Kubernetes", "ArgoCD", "AWS", "Grafana", "OpenTelemetry"],
  },
  {
    id: "lead",
    size: "lg",
    title: "Team leadership",
    line: "Leading L1/L2 support engineers and developers across three regions, around the clock.",
    points: ["Follow-the-sun 24/7 incident response", "Mentoring, code review and hiring"],
    tags: ["LATAM", "EMEA", "APAC", "24/7"],
  },
  {
    id: "delivery",
    size: "lg",
    title: "Project & delivery management",
    line: "Taking multi-client projects from requirement to production, on schedule.",
    points: ["Scoping, estimates and sprint planning", "Stakeholder management & SDLC discipline"],
    tags: ["Agile", "SDLC", "Roadmaps", "Stakeholders"],
  },
];

/** Current multi-region support leadership role. */
export const leadership = {
  company: "PAiCore Technology",
  role: "Technical Support Lead",
  since: "Oct 2026 — Present",
  intro:
    "I lead technical support and delivery for telecom and VAS products used by operators and enterprises across three regions — keeping live networks healthy around the clock and shipping client projects alongside.",
  regions: [
    { code: "LATAM", name: "Latin America", note: "Team lead — operators & enterprise clients" },
    { code: "EMEA", name: "Europe · Middle East · Africa", note: "Deployments, installs & 24/7 support" },
    { code: "APAC", name: "Asia-Pacific", note: "Follow-the-sun coverage & escalations" },
  ],
  run: [
    "L1 / L2 support engineers and L1 / L2 developers",
    "24/7 incident response and escalation across time zones",
    "Multi-operator deployments, installation and infrastructure management",
    "Client delivery — mobile apps and websites, including a sports-club app & site",
    "Configuration and integration across the core network, including CCP integration",
  ],
  domains: [
    "USSD", "SMSC", "SS7", "OCS", "DRA", "HLR", "HSS", "4G / 5G", "CS / PS",
    "SIP", "Roaming", "Interconnect", "Aggregation", "CCP",
  ],
};

/** Flagship case study — iBEX at Safaricom Ethiopia (private, no screenshots). */
export const caseStudy = {
  eyebrow: "Case study · Safaricom Ethiopia",
  title: "iBEX — the USSD platform behind millions of daily transactions",
  story: [
    "iBEX started as a side experiment: rethinking how a USSD platform should be built.",
    "With space from leadership, I led the architecture as it grew into a cloud-native, carrier-grade platform — alongside its companion platform, iNJERA.",
    "It now handles millions of transactions a day, cut costs significantly and shortened time-to-market for new services.",
    "Safaricom's CTIO publicly highlighted iBEX as a real example of the company's “Experiment, Learn Fast” pillar.",
  ],
  facts: [
    { k: "Role", v: "Lead developer & architect" },
    { k: "Scale", v: "Millions of transactions / day" },
    { k: "Build", v: "Cloud-native, carrier-grade" },
    { k: "Outcome", v: "Lower cost, faster launches" },
  ],
  flow: ["Subscriber dials *123#", "SS7 / SIGTRAN gateway", "USSD engine", "Real-time charging", "Services & integrations"],
  stack: ["Spring Boot", "Node.js", "MongoDB", "Dragonfly", "SMPP", "Kubernetes"],
};

export type Role = { title: string; period: string; summary: string; tags: string[] };
export type Company = { company: string; initials: string; period: string; place?: string; roles: Role[] };

export const experience: Company[] = [
  {
    company: "PAiCore Technology",
    initials: "Pi",
    period: "Oct 2026 — Present",
    place: "Remote · LATAM, EMEA, APAC",
    roles: [
      {
        title: "Technical Support Lead",
        period: "Oct 2026 — Present",
        summary:
          "Lead 24/7 support and delivery for telecom & VAS products across three regions; manage L1/L2 support engineers and developers, multi-operator deployments, installation and infrastructure.",
        tags: ["Team lead", "USSD", "SMSC", "SS7", "OCS/DRA", "5G"],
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
        summary:
          "Design and maintain scalable, secure backend services and APIs, and the integrations that keep internal and external systems talking.",
        tags: ["Node.js", "Spring Boot", "Kubernetes", "PostgreSQL"],
      },
    ],
  },
  {
    company: "Roha Labs",
    initials: "RL",
    period: "2024 — Present",
    place: "rohalabs.pro.et",
    roles: [
      {
        title: "Founder & Lead Engineer",
        period: "2024 — Present",
        summary:
          "Run a software studio that designs, builds and ships products end to end — 30+ products across 7 industries, from carrier-grade telecom to AI tutoring, ERPs and native Mac apps.",
        tags: ["Product", "Architecture", "AI", "Full-stack", "Mobile"],
      },
    ],
  },
  {
    company: "Safaricom Ethiopia",
    initials: "S",
    period: "Apr 2023 — Jun 2026 · 3 yrs 3 mos",
    place: "Addis Ababa",
    roles: [
      {
        title: "Manager — Digital Channels Development & Operations",
        period: "Feb 2026 — Jun 2026",
        summary:
          "Led development and operations of digital channels — mobile apps, chatbots and full-stack platforms — managing and mentoring engineering teams and driving CI/CD and DevOps practice.",
        tags: ["Leadership", "Mobile", "DevOps"],
      },
      {
        title: "VAS Systems Engineer / Developer",
        period: "Sep 2024 — Feb 2026",
        summary:
          "Architected and led core development of the iBEX and iNJERA platforms from the ground up, keeping high-concurrency services reliable at millions of daily transactions.",
        tags: ["Architecture", "USSD", "Charging", "Spring Boot"],
      },
      {
        title: "VAS Developer — Graduate Management Trainee",
        period: "Apr 2023 — Sep 2024",
        summary:
          "Joined the VAS engineering track, building and operating value-added services and telecom applications alongside the core network and digital-channel teams.",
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
        summary:
          "Built and maintained full-stack web applications with Angular, React, Node.js and the MERN stack for local and international clients.",
        tags: ["Angular", "React", "Node.js", "MERN"],
      },
    ],
  },
];

export const education = "B.Sc. Computer Science — Dire Dawa University";

export const roha = (slug: string) => `https://rohalabs.pro.et/work/${slug}`;
