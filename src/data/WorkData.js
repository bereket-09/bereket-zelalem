// Work data
//
// Live = publicly accessible, deployed projects or open-source repos (real links).
// Enterprise = flagship production work delivered through private company
// repositories, so shown without public source links.

export const Live = [
    {
        id: "roha",
        name: "Roha Labs — My Studio",
        description:
            "My software studio: 30+ products across 7 industries and 100+ repositories — carrier-grade telecom (the Nova Suite — USSD, SMS, charging), AI-assisted health & education, fintech, commerce and native desktop tools. Designed and built end-to-end.",
        tags: ["Next.js", "Three.js", "Telecom", "AI"],
        url: "https://rohalabs.pro.et",
    },
    {
        id: "nova-ussd",
        name: "Nova USSD Platform",
        description:
            "Carrier-grade USSD suite — SS7 gateway, USSD engine, real-time charging and an operator simulator — plus Nova Flow Studio, a no-code USSD flow designer with a multi-language CMS and AI assistant.",
        tags: ["Spring Boot", "SS7", "USSD", "Charging"],
        url: "https://rohalabs.pro.et/work/nova-ussd",
    },
    {
        id: "devicelens",
        name: "DeviceLens",
        description:
            "Device intelligence from operator signalling — SIM↔device mapping, SIM-swap & fraud detection, EIR lists, 5G-readiness insights and device-aware campaigns.",
        tags: ["Telecom", "Signalling", "Analytics"],
        url: "https://rohalabs.pro.et/work/devicelens",
    },
    {
        id: "termdeck",
        name: "TermDeck",
        description:
            "Native macOS SSH / SFTP / RDP / AWS-SSM session manager with a Keychain-backed vault, file browser, live server stats and AI agents that never see your passwords.",
        tags: ["Swift", "macOS", "DevTools"],
        url: "https://rohalabs.pro.et/work/termdeck",
    },
    {
        id: "telecom-class",
        name: "Telecom Class",
        description:
            "Hands-on courses on SS7, Diameter and core-network engineering — teaching how real carrier signalling and charging systems are built.",
        tags: ["Education", "SS7", "Diameter"],
        url: "https://telecom-class.vercel.app",
    },
    {
        id: "gleam",
        name: "Gleam · open source",
        description:
            "SwiftUI macOS system cleaner — reclaim disk space through a fast, native interface. Free and open source.",
        tags: ["Swift", "SwiftUI", "macOS"],
        url: "https://github.com/bereket-09/gleam",
    },
    {
        id: "ethiolance",
        name: "EthioLance · open source",
        description:
            "Ethiopian freelance marketplace with escrow-based milestone payments and Telegram notifications.",
        tags: ["Full-stack", "Payments", "Telegram"],
        url: "https://github.com/bereket-09/EthioLance",
    },
    {
        id: "keypulse",
        name: "KeyPulse · open source",
        description:
            "API-key gateway — scoped keys, rate limiting and usage analytics for protecting and metering APIs.",
        tags: ["Node.js", "API", "Security"],
        url: "https://github.com/bereket-09/keypulse-fullstack",
    },
]

export const Enterprise = [
    {
        id: "ibex",
        name: "iBEX USSD & Messaging Platform",
        featured: true,
        description:
            "Core USSD, messaging and real-time charging platform powering self-service and financial services for millions of Safaricom Ethiopia subscribers daily. Architected and led from the ground up — recognized by Safaricom Group leadership as a flagship, carrier-grade build.",
        tags: ["Spring Boot", "Node.js", "MongoDB", "Dragonfly", "SMPP"],
    },
    {
        id: "injera",
        name: "iNJERA Platform",
        description:
            "Companion carrier-grade platform engineered alongside iBEX — high-concurrency service delivery with real-time charging and core-network integration.",
        tags: ["Spring Boot", "Charging", "Core Network"],
    },
    {
        id: "superapp",
        name: "Digital Lifestyle Super App",
        description:
            "Mobile super app with a mini-app framework, centralized game engine and local + international payment integrations (M-PESA, Stripe, Play & App Store).",
        tags: ["Flutter", "Next.js", "Stripe", "Kubernetes"],
    },
    {
        id: "trivia",
        name: "SMS Trivia & Engagement",
        description:
            "SMS-based customer engagement platform serving large daily audiences, integrated with telecom charging, CRM, BSS and service-delivery systems.",
        tags: ["Node.js", "RabbitMQ", "Charging GW", "SDP"],
    },
]

export const Profiles = [
    { label: "GitHub", url: "https://github.com/bereket-09" },
    { label: "Roha Labs", url: "https://rohalabs.pro.et" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/bereket-zelalem/" },
]
