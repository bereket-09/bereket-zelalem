// Experience + skills, sourced from Bereket Zelalem's CV / LinkedIn.
// Companies group their roles LinkedIn-style (a company can hold a
// progression of roles).

export const Experience = [
    {
        company: "PAiCore Technology",
        initials: "Pi",
        period: "Oct 2026 — Present",
        roles: [
            {
                role: "Technical Support Lead",
                period: "Oct 2026 — Present",
                summary:
                    "Lead 24/7 technical support and delivery for telecom & VAS products across three global regions — LATAM, EMEA and APAC. Manage L1/L2 support engineers and developers, own multi-operator deployments, installation and infrastructure management, and hands-on configuration across USSD, SMSC, SS7, OCS/DRA charging, HSS/HLR, SIP, roaming, interconnect, aggregation and 4G/5G cores.",
                stack: ["USSD", "SS7", "SMSC", "OCS/DRA", "SIP", "5G Core"],
            },
        ],
    },
    {
        company: "Roha Labs",
        initials: "RL",
        period: "2024 — Present",
        roles: [
            {
                role: "Founder & Lead Engineer",
                period: "2024 — Present",
                summary:
                    "Founded a software studio that designs, builds and ships products end-to-end — 30+ products across 7 industries and 100+ repositories, from carrier-grade telecom platforms (the Nova Suite) to AI-assisted health, education and fintech, plus native macOS tools.",
                stack: ["Next.js", "Node.js", "Three.js", "Swift", "AI/LLM"],
            },
        ],
    },
    {
        company: "Infra Tech Software Services",
        initials: "IT",
        period: "May 2026 — Present",
        roles: [
            {
                role: "Senior Backend Developer",
                period: "May 2026 — Present",
                summary:
                    "Design and maintain scalable, secure backend services and APIs, and the integrations that keep internal and external systems interoperable — focused on performance, reliability and clean architecture.",
                stack: ["Node.js", "Spring Boot", "Kubernetes", "PostgreSQL"],
            },
        ],
    },
    {
        company: "Safaricom Ethiopia",
        initials: "S",
        period: "Apr 2023 — Jun 2026 · 3 yrs 3 mos",
        roles: [
            {
                role: "Manager — Digital Channels Development & Operations",
                period: "Feb 2026 — Jun 2026",
                summary:
                    "Led development and operations of customer-facing digital channels — mobile apps, chatbots and full-stack platforms — while managing and mentoring engineering teams and driving DevOps and CI/CD practices.",
                stack: ["Next.js", "Flutter", "Stripe", "AWS"],
            },
            {
                role: "VAS Systems Engineer / Developer",
                period: "Sep 2024 — Feb 2026",
                summary:
                    "Architected and led core development of the iBEX and iNJERA platforms from the ground up — carrier-grade USSD, messaging and real-time charging serving millions of transactions daily. Recognized by Safaricom Group leadership.",
                stack: ["Spring Boot", "Node.js", "MongoDB", "Dragonfly", "SMPP"],
            },
            {
                role: "VAS Developer — Graduate Management Trainee",
                period: "Apr 2023 — Sep 2024",
                summary:
                    "Joined Safaricom's VAS engineering track as a Graduate Management Trainee, building and operating value-added services and telecom applications alongside the core network and digital-channel teams.",
                stack: ["Java", "Node.js", "USSD", "SMPP"],
            },
        ],
    },
    {
        company: "Dev Corner ET & Cloud Counselage",
        initials: "DC",
        period: "2022 — 2023",
        roles: [
            {
                role: "Full-Stack Developer",
                period: "2022 — 2023",
                summary:
                    "Built and maintained full-stack web applications with Angular, React, Node.js and the MERN stack for local and international clients — delivering scalable, high-performance solutions end to end.",
                stack: ["Angular", "React", "Node.js", "Laravel"],
            },
        ],
    },
]

export const SkillGroups = [
    {
        title: "Languages",
        items: ["Java", "JavaScript", "TypeScript", "PHP", "Python", "Dart", "Go", "Swift"],
    },
    {
        title: "Frameworks",
        items: [
            "Spring Boot",
            "Node.js",
            "NestJS",
            "React",
            "Next.js",
            "Angular",
            "Laravel",
            "Flutter",
        ],
    },
    {
        title: "Telecom / VAS",
        items: ["USSD", "SMSC / SMPP", "SS7 / MAP", "Diameter", "OCS / DRA", "HSS / HLR", "SIP / IMS", "4G / 5G Core"],
    },
    {
        title: "Databases",
        items: [
            "PostgreSQL",
            "MySQL",
            "MongoDB",
            "Redis",
            "DragonflyDB",
            "Oracle",
        ],
    },
    {
        title: "Cloud & DevOps",
        items: [
            "Docker",
            "Kubernetes",
            "AWS",
            "GitLab CI/CD",
            "ArgoCD",
            "Helm",
            "Ansible",
        ],
    },
    {
        title: "Observability & AI",
        items: ["Grafana", "Prometheus", "OpenTelemetry", "ELK Stack", "LLM / AI tooling"],
    },
]

export const Stats = [
    { value: "~5", label: "Years building software" },
    { value: "30+", label: "Products shipped" },
    { value: "Millions", label: "Users served daily" },
]
