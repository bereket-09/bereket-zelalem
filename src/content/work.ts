/* ─────────────────────────────────────────────────────────────
   Work — the products shown on the site.
   One flat list, tagged by what we built (platform) and who it
   serves (industry). Every image is a real screenshot.
   ───────────────────────────────────────────────────────────── */

export type Capability =
  | "ai"
  | "telecom"
  | "web"
  | "mobile"
  | "desktop"
  | "enterprise"
  | "opensource";

export const capabilityLabels: Record<Capability, string> = {
  ai: "AI",
  telecom: "Telecom",
  web: "Web & SaaS",
  mobile: "Mobile",
  desktop: "Desktop",
  enterprise: "Enterprise",
  opensource: "Open source",
};

export type Industry =
  | "Telecom"
  | "Healthcare"
  | "Education"
  | "Finance"
  | "Commerce & Media"
  | "Hospitality"
  | "Developer tools";

export interface Shot {
  src: string;
  alt: string;
  /** CSS object-position for crops; default "top left". */
  pos?: string;
  /** Phone-shaped screenshot: shown whole on a tinted backdrop. */
  phone?: boolean;
}

export interface Project {
  slug: string;
  name: string;
  kind: string; // e.g. "SMS platform"
  industry: Industry;
  caps: Capability[];
  summary: string;
  images: Shot[];
  /** One-line positioning, shown bold before the summary. */
  tagline?: string;
  /** Who it is for. */
  audience?: string;
  /** Plain-language paragraph for the product page. */
  overview?: string;
  /** What it does, as short outcome statements. */
  highlights?: string[];
  stack: string[];
  repo?: string;
  featured?: boolean;
  /** Screenshot is a dark UI — lets cards pick a matching frame. */
  dark?: boolean;
}

const gh = (r: string) => `https://github.com/bereket-09/${r}`;

export const projects: Project[] = [
  {
    slug: "nova-sms",
    tagline: "Telco-grade SMS aggregator and service delivery platform.",
    audience: "For mobile operators, aggregators and enterprises sending at volume.",
    overview:
      "This is the platform a business sends its SMS through. It connects directly to the mobile operators, checks every message before it goes out, and keeps track of what each customer sent and what it cost.",
    highlights: [
      "Send to any carrier from one account, without integrating each network yourself",
      "Block bad traffic before it reaches the network, with rules on route, price, content and sender",
      "Give every client their own account, balance and budget on shared infrastructure",
      "Run campaigns and two-way short codes, and see delivery in real time",
    ],
    name: "Nova SMS Aggregator",
    kind: "Carrier SMS platform",
    industry: "Telecom",
    caps: ["telecom", "web", "ai", "enterprise"],
    featured: true,
    dark: true,
    summary:
      "A multi-tenant SMS platform between businesses and mobile networks. It connects to carriers over SMPP and HTTP, screens every message through a firewall, routes by cost and quality, and bills each account as it sends.",
    images: [
      { src: "/work/nova-sms-overview.webp", alt: "Platform overview with traffic and delivery rate" },
      { src: "/work/nova-sms-routing.webp", alt: "Route analytics by carrier" },
      { src: "/work/nova-sms-fraud.webp", alt: "Fraud and risk centre" },
      { src: "/work/nova-sms-deliverability.webp", alt: "Deliverability dashboard" },
      { src: "/work/nova-sms-report-builder.webp", alt: "Report builder" },
      { src: "/work/nova-sms-integrations.webp", alt: "Integrations catalogue" },
      { src: "/work/nova-sms-gateway.webp", alt: "Inbound gateway configuration" },
      { src: "/work/nova-messaging-site.webp", alt: "Nova Messaging — the public product site" },
      { src: "/work/nova-messaging-platform.webp", alt: "One platform for OTP, alerts and campaigns" },
    ],
    stack: ["Next.js", "NestJS", "Kotlin", "Spring Boot", "SMPP", "NATS", "PostgreSQL", "Redis"],
  },
  {
    slug: "termdeck",
    name: "RohaXterm",
    kind: "Native macOS app",
    industry: "Developer tools",
    caps: ["desktop", "ai"],
    featured: true,
    dark: true,
    summary:
      "RohaXterm (formerly TermDeck): a free, open-source macOS session manager for SSH, SFTP, RDP, VNC, Telnet and AWS SSM. Saved sessions in a folder tree, a Keychain vault, a file browser beside every tab, a command palette and snippets, live server stats, and AI agents that can run commands without ever seeing a password.",
    images: [
      { src: "/work/apps/termdeck-terminal.webp", alt: "Session tree, SSH terminal and live server stats" },
      { src: "/work/apps/termdeck-sftp.webp", alt: "SFTP browser next to the terminal" },
      { src: "/work/apps/termdeck-customers.webp", alt: "Customer view of a server fleet" },
      { src: "/work/apps/termdeck-ai-agents.webp", alt: "AI agent permissions" },
    ],
    stack: ["Swift", "SwiftUI", "AppKit", "SwiftTerm", "OpenSSH", "MCP"],
  },
  {
    slug: "auramed-pharmacy",
    tagline: "The whole pharmacy, counter to books.",
    audience: "For pharmacies and pharmacy chains.",
    overview:
      "The till-and-stockroom system for a pharmacy: it rings up sales, tracks every medicine on the shelf, records what's dispensed, and flags what needs reordering. It keeps a busy pharmacy from running out or overstocking.",
    highlights: [
      "Serve customers faster at the counter with a clean point-of-sale",
      "Always know what's in stock and what's running low",
      "Automatically flag items for reorder before they run out",
      "Run one shop or a whole chain from the same system",
    ],
    name: "AuraMed Pharmacy",
    kind: "Pharmacy ERP",
    industry: "Healthcare",
    caps: ["enterprise", "web", "mobile"],
    featured: true,
    summary:
      "Point-of-sale, batch and expiry-aware stock control, dispensing and automatic reorder for single pharmacies and multi-branch chains, with finance and reporting built in.",
    images: [
      { src: "/work/auramed-dashboard.webp", alt: "Pharmacy dashboard" },
      { src: "/work/auramed-pos.webp", alt: "Point of sale" },
      { src: "/work/auramed-inventory.webp", alt: "Inventory" },
      { src: "/work/auramed-finance.webp", alt: "Financial overview" },
      { src: "/work/auramed-reports.webp", alt: "Reports" },
    ],
    stack: ["Next.js", "React", "Drizzle", "PostgreSQL", "Better Auth", "Capacitor"],
  },
  {
    slug: "devicelens",
    tagline: "Know every device on the network, and act on it.",
    audience: "For mobile network operators' fraud, network and marketing teams.",
    overview:
      "Every time a phone attaches to the network it says what it is. DeviceLens listens to that, keeps track of which SIM is in which handset for every customer, and turns it into answers: who just swapped their SIM, which handsets are stolen or cloned, how many customers could use 4G or 5G but don't, and who should get the settings or offer that fits their phone.",
    highlights: [
      "Spot SIM swaps and device changes as they happen",
      "Catch SIM boxes, SIM hopping, cloned IMEIs and stolen IoT SIMs",
      "Block stolen or uncertified handsets with grey and black lists",
      "Target 4G, 5G and VoLTE upgrades at the customers whose phones can take them",
    ],
    name: "DeviceLens",
    kind: "Device intelligence",
    industry: "Telecom",
    caps: ["telecom", "ai", "enterprise"],
    featured: true,
    dark: true,
    summary:
      "Device intelligence from the signalling an operator already has: which SIM is in which phone, device changes and SIM swaps, fraud and EIR lists, 5G readiness and device-aware campaigns.",
    images: [
      { src: "/work/devicelens-subscriber.webp", alt: "Subscriber device profile" },
      { src: "/work/devicelens-live-activity.webp", alt: "Live signalling activity" },
      { src: "/work/devicelens-network-readiness.webp", alt: "Network readiness" },
      { src: "/work/devicelens-fraud-eir.webp", alt: "Fraud and EIR" },
      { src: "/work/devicelens-campaigns.webp", alt: "Device-aware campaigns" },
    ],
    stack: ["Java", "Spring Boot", "Kafka Streams", "ClickHouse", "PostgreSQL", "React"],
  },
  {
    slug: "nova-flow-studio",
    tagline: "No-code visual designer & CMS for USSD services.",
    audience: "For operator and VAS teams who design USSD services.",
    overview:
      "A drag-and-drop tool where your team designs the dial-in menus customers see, writes the wording in several local languages, and publishes them live — no coding required. Several people can work on the same menu together at once.",
    highlights: [
      "Design and change dial-in services yourself, without waiting on developers",
      "Offer menus in five local languages from one place",
      "Let a team build the same service together in real time",
      "Preview a new service against the live engine before publishing",
    ],
    name: "Nova Flow Studio",
    kind: "No-code USSD designer",
    industry: "Telecom",
    caps: ["telecom", "web", "ai"],
    summary:
      "Drag-and-drop flow design, a multi-language screen CMS, real-time collaboration and an AI assistant, publishing straight to the USSD runtime.",
    images: [
      { src: "/work/nova-flow-studio.webp", alt: "Nova Flow Studio landing", pos: "top center" },
      { src: "/work/nova-designer.webp", alt: "Visual flow designer" },
      { src: "/work/nova-screens.webp", alt: "Screen CMS" },
      { src: "/work/nova-functions.webp", alt: "Functions" },
    ],
    stack: ["Next.js 16", "React 19", "XYFlow", "Monaco", "Yjs", "MongoDB", "Claude API"],
  },
  {
    slug: "nova-ussd",
    tagline: "The stack behind every *123# on a network.",
    audience: "For mobile network operators and the VAS providers who integrate with them.",
    overview:
      "When someone dials *123# on their phone, something has to answer the mobile network, remember where they are in the menu, show the next screen, and charge them correctly — in under a second, for millions of people. This is that something. It also ships with a simulator that pretends to be the operator's network, so the whole thing can be built and tested without touching live infrastructure.",
    highlights: [
      "Answer the network directly instead of renting someone else's gateway",
      "Run many brands and services from one platform, each kept private",
      "Charge in real time against prepaid balance or a postpaid account",
      "Test the full path end to end before going anywhere near production",
    ],
    name: "Nova USSD Platform",
    kind: "SS7 / USSD stack",
    industry: "Telecom",
    caps: ["telecom", "enterprise"],
    dark: true,
    summary:
      "The whole dial-in path: the SS7 gateway that answers the network, the engine that decides what each customer sees, real-time charging, and an operator simulator for testing end to end.",
    images: [{ src: "/work/nova-ussd-simulator.webp", alt: "USSD handset simulator", pos: "center" }],
    stack: ["Java", "Spring Boot", "jSS7 / SIGTRAN", "Redis", "MongoDB", "OpenTelemetry"],
  },
  {
    slug: "gleam",
    name: "Gleam",
    kind: "Native macOS app",
    industry: "Developer tools",
    caps: ["desktop", "opensource"],
    summary:
      "A native macOS cleaner in SwiftUI: system junk, app uninstaller, space lens, duplicates, large files and maintenance tasks.",
    images: [
      { src: "/work/apps/gleam-smart-care.webp", alt: "Smart Care scan" },
      { src: "/work/apps/gleam-space-lens.webp", alt: "Space Lens" },
      { src: "/work/apps/gleam-uninstaller.webp", alt: "Uninstaller" },
      { src: "/work/apps/gleam-performance.webp", alt: "Performance" },
    ],
    stack: ["Swift", "SwiftUI", "macOS"],
    repo: gh("gleam"),
  },
  {
    slug: "snip",
    name: "Snip",
    kind: "Native macOS app",
    industry: "Developer tools",
    caps: ["desktop", "opensource"],
    dark: true,
    summary: "A menu bar screenshot and markup app for macOS: capture, annotate with arrows, boxes and numbered marks, and share.",
    images: [
      { src: "/work/apps/snip-editor.webp", alt: "Markup editor" },
      { src: "/work/apps/snip-result.webp", alt: "Annotated result" },
      { src: "/work/apps/snip-marks.webp", alt: "Numbered marks" },
    ],
    stack: ["Swift", "AppKit"],
    repo: gh("snip"),
  },
  {
    slug: "digital-campus",
    tagline: "One account for everything a university runs.",
    audience: "For universities and higher-education institutions.",
    overview:
      "Students get one login for their whole university — timetable, marks, attendance, fees, library and any request they need to file. Staff see the same record from their side, so nobody is chasing paper between offices.",
    highlights: [
      "Give every student one account for every university service",
      "Let a request be filed once and tracked to the office handling it",
      "Put timetable, coursework, marks and attendance in one record",
      "Join live classes and catch up on recordings in the same place",
    ],
    name: "Digital Campus",
    kind: "University platform",
    industry: "Education",
    caps: ["web", "mobile", "ai", "enterprise"],
    summary:
      "Registration, records, timetable, coursework, fees, library, residence and an AI help desk for a whole university, behind one sign-on, on web and mobile.",
    images: [
      { src: "/work/ddu-portal-today.webp", alt: "Student portal today view" },
      { src: "/work/ddu-portal-fees.webp", alt: "Fees and payments" },
      { src: "/work/ddu-portal-ask.webp", alt: "Ask — AI help desk" },
      { src: "/work/ddu-portal-library.webp", alt: "Library" },
      { src: "/work/ddu-mobile.webp", alt: "Mobile app", phone: true },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Keycloak", "OPA"],
  },
  {
    slug: "kemer",
    tagline: "Online learning management system.",
    audience: "For schools, academies and training providers.",
    overview:
      "An online learning platform where instructors build courses, learners work through them, and admins see who's enrolled and how they're progressing. It can be delivered under your institution's own brand.",
    highlights: [
      "Deliver courses and training online, anytime",
      "Track learner progress and completion at a glance",
      "Assess learners with built-in quizzes and grading",
      "Launch the platform under your own institution's brand",
    ],
    name: "Kemer Learning",
    kind: "AI learning platform",
    industry: "Education",
    caps: ["ai", "web", "mobile", "enterprise"],
    summary:
      "Every subject, every grade, with a patient AI mentor beside each student — plus school management and operations for the people who run them.",
    images: [
      { src: "/work/kemer-ai.webp", alt: "Kemer — every subject, every grade", pos: "top center" },
      { src: "/work/kemer-learning.webp", alt: "Choose your AI mentor", pos: "top center" },
      { src: "/work/kemer-subjects.webp", alt: "Subjects by grade", pos: "top center" },
      { src: "/work/kemer-teacher-overview.webp", alt: "School portal: a teacher's view of the whole class at a glance" },
      { src: "/work/kemer-teacher-report.webp", alt: "Class report: subject accuracy and units to re-teach" },
      { src: "/work/kemer-teacher-students.webp", alt: "Every student's exam readiness, XP and mock average" },
      { src: "/work/kemer-console-overview.webp", alt: "Operations console: learners, revenue, schools and AI use" },
      { src: "/work/kemer-console-mentors.webp", alt: "AI mentors and how much each one is used" },
      { src: "/work/kemer-admin.webp", alt: "Operations console" },
      { src: "/work/kemer-schools.webp", alt: "School sign in" },
    ],
    stack: ["React", "Node.js", "PostgreSQL"],
  },
  {
    slug: "student-clinic",
    tagline: "A campus health service, end to end.",
    audience: "For universities, colleges and large campuses running their own health service.",
    overview:
      "A university's own clinic needs everything a small hospital needs, and it serves thousands of students at once. This runs the whole thing: students check in at reception, get triaged, see a doctor, go to the lab or pharmacy, and every step lands on one record. Staff see a live board of who is waiting where.",
    highlights: [
      "Move a student from reception to pharmacy on one record, no paper handoffs",
      "See exactly who is waiting, with whom, and for how long",
      "Keep laboratory and pharmacy in step with the consultation that ordered them",
      "Report on campus health activity without exporting patient detail",
    ],
    name: "University Student Clinic",
    kind: "Clinic ERP",
    industry: "Healthcare",
    caps: ["enterprise", "web"],
    summary:
      "Reception, triage, consultation, laboratory, pharmacy and wards on one patient record, with a live queue board.",
    images: [
      { src: "/work/ddu-clinic-erp-admin.webp", alt: "Clinic admin dashboard" },
      { src: "/work/ddu-clinic-dashboard.webp", alt: "Clinic dashboard" },
      { src: "/work/ddu-clinic-erp-landing.webp", alt: "Patient-facing landing page" },
      { src: "/work/ddu-clinic-erp-doctor.webp", alt: "Doctor workspace" },
    ],
    stack: ["Next.js", "React", "PostgreSQL"],
  },
  {
    slug: "core-insight",
    tagline: "Network KPI analytics, read the same way every time.",
    audience: "For mobile network operations and performance teams.",
    overview:
      "Mobile networks produce huge spreadsheets of performance figures. This takes those exports, checks them, applies the thresholds the team agreed, and publishes one dashboard everyone reads the same way — instead of each engineer cutting their own spreadsheet.",
    highlights: [
      "Replace hand-cut spreadsheets with one reviewed report",
      "Apply agreed KPI thresholds consistently, every cycle",
      "Catch bad or missing data at upload rather than in a meeting",
      "Share the same dashboard across engineering and management",
    ],
    name: "Core Insight",
    kind: "Network KPI analytics",
    industry: "Telecom",
    caps: ["telecom", "ai", "opensource"],
    dark: true,
    summary:
      "Turns raw network exports into reviewed reporting with seasonality-aware anomaly detection and forecasting — one version of every KPI.",
    images: [{ src: "/work/coreinsight.webp", alt: "Core Insight sign in", pos: "top center" }],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    repo: gh("BituInsight"),
  },
  {
    slug: "salon",
    tagline: "Multi-branch salon operations & payroll.",
    audience: "For salons and multi-branch salon chains.",
    overview:
      "Runs the day at a salon end to end: customers check in, get assigned to a stylist, receive their service, and pay an itemized bill — while the system tracks each employee's commission and attendance. It works across several branches at once.",
    highlights: [
      "Run the full customer visit from check-in to paid invoice",
      "Track staff commission and attendance automatically",
      "Manage several salon branches from one system",
      "See sales and staff performance with clear reporting",
    ],
    name: "Omotenashi Salon",
    kind: "Multi-branch operations",
    industry: "Hospitality",
    caps: ["web", "enterprise"],
    summary: "Check-in, staff assignment, invoicing, commission and attendance across salon branches.",
    images: [
      { src: "/work/milana-site.webp", alt: "Salon website", pos: "top center" },
      { src: "/work/milana-overview.webp", alt: "Operations overview" },
    ],
    stack: ["Node.js", "Express", "PostgreSQL", "React"],
  },
  {
    slug: "mesa",
    tagline: "Menus, orders, tables & billing.",
    audience: "For restaurants and restaurant chains.",
    overview:
      "Runs the floor at a restaurant: manage the menu and prices, take orders, track tables, and settle the bill. It works for a single venue or a chain of them.",
    highlights: [
      "Take orders and manage tables smoothly during service",
      "Keep the menu and pricing up to date in one place",
      "Settle bills and accept payments quickly",
      "Run one venue or a whole chain with the same system",
    ],
    name: "Mesa",
    kind: "Restaurant operations",
    industry: "Hospitality",
    caps: ["web", "enterprise"],
    summary: "Menus, orders, kitchen stations, tables and billing, with a role for every person on the floor.",
    images: [
      { src: "/work/mesa-orders.webp", alt: "Taking an order at the table" },
      { src: "/work/mesa-stations.webp", alt: "Pick a station: waiter, kitchen, bar, cashier", pos: "center" },
      { src: "/work/mesa-staff.webp", alt: "Who's working? Tap your avatar, then your PIN", pos: "center" },
      { src: "/work/mesa-signin.webp", alt: "Staff sign in" },
    ],
    stack: ["Next.js", "PostgreSQL", "React"],
  },
  {
    slug: "omotenashi-hospitality",
    tagline: "Hotel & property management, front desk to billing.",
    audience: "For hotels, lodges and guesthouses.",
    overview:
      "Runs a hotel from the front desk: see which rooms are free, take reservations, check guests in and out, and settle their bill at departure. It works for one property or a group of them.",
    highlights: [
      "See room availability and take reservations at a glance",
      "Check guests in and out quickly at the front desk",
      "Bill guests accurately for their stay and extras",
      "Manage one hotel or a group of properties together",
    ],
    name: "Omotenashi Hospitality",
    kind: "Property management",
    industry: "Hospitality",
    caps: ["web", "enterprise"],
    summary: "Rooms, reservations, front desk and billing for hotels, lodges and guesthouses.",
    images: [
      { src: "/work/omotenashi-site.webp", alt: "Omotenashi website", pos: "top center" },
      { src: "/work/omotenashi-modules.webp", alt: "Modules" },
    ],
    stack: ["Node.js", "PostgreSQL", "React"],
  },
  {
    slug: "pos",
    tagline: "Retail point-of-sale that pairs with your store.",
    audience: "For retailers selling in-store and online.",
    overview:
      "The checkout system for a physical shop: ring up sales, print receipts, and keep stock counts accurate — sharing the same products and inventory as your online store so the two never drift apart.",
    highlights: [
      "Check out customers quickly in-store with receipts",
      "Keep one stock count across your shop and online store",
      "See sales across counters in one place",
      "Connect physical retail to your online catalog",
    ],
    name: "KiloCart POS",
    kind: "Retail point of sale",
    industry: "Commerce & Media",
    caps: ["web", "enterprise"],
    summary: "Sales, inventory and receipts that share catalog and stock with online storefronts.",
    images: [
      { src: "/work/pos-dashboard.webp", alt: "Sales dashboard" },
      { src: "/work/pos-floor.webp", alt: "Checkout counter" },
    ],
    stack: ["React", "Node.js", "PostgreSQL"],
  },
  {
    slug: "adrewards",
    tagline: "Create, launch & track ad campaigns.",
    audience: "For brands, retailers and marketing teams.",
    overview:
      "A place to create ad campaigns, set who sees them and how much to spend, launch them, and watch how they perform — all from one dashboard. It takes the guesswork out of running ads.",
    highlights: [
      "Launch ad campaigns from one place without juggling tools",
      "Set budgets and target the right audience for each campaign",
      "Track how every campaign is performing as it runs",
      "Adjust live campaigns quickly based on what's working",
    ],
    name: "AdRewards",
    kind: "Rewarded advertising",
    industry: "Telecom",
    caps: ["telecom", "web", "mobile"],
    dark: true,
    summary: "Attention, paid back in data and airtime: users watch ads and the operator's charging layer credits them instantly.",
    images: [
      { src: "/work/adrewards-live.webp", alt: "AdRewards landing", pos: "top center" },
      { src: "/work/adrewards-overview.webp", alt: "Advertiser overview" },
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL"],
  },
  {
    slug: "adview",
    tagline: "Video ad campaigns with guaranteed, measured views.",
    audience: "For marketers and advertising teams running video campaigns.",
    overview:
      "Lets a marketer run video adverts and only count the views that genuinely finished. They can see how many people watched, how far through they got, and what it cost.",
    highlights: [
      "Run video campaigns with views that are verified, not estimated",
      "Pay against completion rather than impressions served",
      "Watch engagement and completion as the campaign runs",
      "Keep marketer and administrator access clearly separated",
    ],
    name: "AdView Pro",
    kind: "Video ad platform",
    industry: "Commerce & Media",
    caps: ["web"],
    summary: "Launch a video campaign, pay only for views that complete, and follow engagement as it happens.",
    images: [{ src: "/work/adviewpro.webp", alt: "AdView Pro", pos: "top center" }],
    stack: ["Next.js", "Node.js", "PostgreSQL"],
  },
  {
    slug: "bechill",
    tagline: "Streaming for film, series and live TV.",
    audience: "For media and entertainment operators.",
    overview:
      "A place to watch films, series and live TV channels. It remembers where you stopped, keeps your watchlist, and lets a group watch the same thing at the same time with a shared chat. There is a phone app to go with it.",
    highlights: [
      "Carry one watchlist and resume progress across every device",
      "Run 24/7 live channels alongside an on-demand catalogue",
      "Let viewers watch together in sync, with chat, from anywhere",
      "Install it as an app on a phone without an app-store release",
    ],
    name: "Be Chill Streams",
    kind: "Streaming platform",
    industry: "Commerce & Media",
    caps: ["web", "mobile"],
    dark: true,
    summary: "Movies, series and 24/7 live channels with watch progress, synchronised watch parties and a companion mobile app.",
    images: [
      { src: "/work/bechill-home.webp", alt: "Home: featured titles and trending rows" },
      { src: "/work/bechill-title.webp", alt: "Title page with cast, trailer and server choice" },
      { src: "/work/bechill-series.webp", alt: "Series hub with trending shows" },
      { src: "/work/bechill-search.webp", alt: "Search across movies, series and anime" },
      { src: "/work/bechill-watchparty.webp", alt: "Watch party", pos: "top center" },
      { src: "/work/bechill-signin.webp", alt: "Sign in by QR code from the mobile app" },
      { src: "/work/streaming-profiles.webp", alt: "Profiles" },
    ],
    stack: ["Next.js 16", "Supabase", "hls.js", "Flutter"],
  },
  {
    slug: "ethiolance",
    tagline: "Freelance marketplace with milestone escrow.",
    audience: "For marketplace operators and professional service networks.",
    overview:
      "Clients post work, freelancers bid for it, and the money is held safely until each agreed stage is finished. If the two sides disagree, an admin can step in and settle it.",
    highlights: [
      "Money is held in escrow and released per milestone, so neither side carries the whole risk",
      "Disputes have a defined path to resolution instead of ending in a standoff",
      "Clients and freelancers talk inside the platform, so the record stays with the contract",
      "Ratings and reviews build a reputation that travels between jobs",
    ],
    name: "EthioLance",
    kind: "Freelance marketplace",
    industry: "Commerce & Media",
    caps: ["web", "opensource"],
    summary:
      "A freelance marketplace for Ethiopian professionals: job posts, proposals, contracts paid out milestone by milestone from escrow, real-time messages, Telegram job alerts and an admin console.",
    images: [
      { src: "/work/ethiolance-home.webp", alt: "Find talent, get work done", pos: "top center" },
      { src: "/work/ethiolance-client-dashboard.webp", alt: "Client dashboard" },
      { src: "/work/ethiolance-contract.webp", alt: "Contract with escrow-funded milestones" },
      { src: "/work/ethiolance-jobs.webp", alt: "Browse jobs" },
      { src: "/work/ethiolance-freelancers.webp", alt: "Find talent" },
      { src: "/work/ethiolance-messages.webp", alt: "Real-time messages" },
      { src: "/work/ethiolance-admin.webp", alt: "Admin platform overview" },
    ],
    stack: ["React 18", "Vite", "TypeScript", "Express", "Prisma", "PostgreSQL", "Socket.io"],
    repo: gh("EthioLance"),
  },
  {
    slug: "hisab-ledger",
    tagline: "Secure digital ledger & wallet.",
    audience: "For fintechs and any product that moves or tracks money.",
    overview:
      "The trustworthy record-keeping core that tracks every balance, transaction and statement behind a financial product. It's the dependable foundation other money apps are built on.",
    highlights: [
      "Keep an accurate, tamper-evident record of every transaction",
      "Track balances and produce statements on demand",
      "Provide a trusted foundation for lending and payment products",
      "Embed reliable money-tracking into other systems",
    ],
    name: "Hisab Ledger",
    kind: "Wallet & ledger",
    industry: "Finance",
    caps: ["mobile", "web"],
    summary: "An auditable ledger and wallet core — balances, transactions and statements — that underpins lending and payments.",
    images: [{ src: "/work/digital-ledger.webp", alt: "Customer ledger on mobile", phone: true }],
    stack: ["Node.js", "PostgreSQL"],
  },
  {
    slug: "hisab-pay",
    tagline: "Payments & mobile wallet on the Hisab ledger.",
    audience: "For wallet providers, fintechs and merchant networks.",
    overview:
      "A mobile wallet for everyday money: send and receive funds, top up your balance, and pay shops — all backed by Hisab's secure record-keeping so every movement is traceable.",
    highlights: [
      "Let users send and receive money from their phones",
      "Accept payments from customers at merchants",
      "Top up and manage a wallet balance easily",
      "Keep every payment on a secure, auditable ledger",
    ],
    name: "Hisab Pay",
    kind: "Merchant payments",
    industry: "Finance",
    caps: ["web", "mobile"],
    summary: "QR codes and payment links for merchants, settled to the Hisab ledger.",
    images: [{ src: "/work/qr-merchant.webp", alt: "QR merchant portal", pos: "center" }],
    stack: ["Node.js", "PostgreSQL", "React"],
  },
  {
    slug: "keypulse",
    tagline: "API key gateway and real-time usage analytics.",
    audience: "For teams exposing APIs to partners or external developers.",
    overview:
      "If you let other companies or developers call your systems, this hands out their access keys, stops anyone hammering you too hard, and shows exactly who is calling what. Keys are stored so that even you cannot read them back.",
    highlights: [
      "Give each partner their own key, scoped to only what they may call",
      "Stop one caller exhausting the service for everyone else",
      "See live which developers are calling what, and how often",
      "Prove who accessed which endpoint, and when",
    ],
    name: "KeyPulse",
    kind: "API key gateway",
    industry: "Developer tools",
    caps: ["web", "enterprise", "opensource"],
    dark: true,
    summary: "Issue scoped API keys, enforce precise rate limits and see how every developer actually uses your API.",
    images: [{ src: "/work/keypulse.webp", alt: "KeyPulse", pos: "top center" }],
    stack: ["Java 21", "Spring Boot 3", "Next.js", "PostgreSQL"],
    repo: gh("keypulse-fullstack"),
  },
  {
    slug: "coffee-link",
    tagline: "A directory connecting Ethiopian coffee to the world.",
    audience: "For coffee producers, exporters, roasters and international buyers.",
    overview:
      "A place where international buyers can find real Ethiopian coffee businesses and contact them directly. Each business is verified and listed with its region, what it produces and how to reach it — no broker in the middle.",
    highlights: [
      "Put verified Ethiopian coffee businesses in front of global buyers",
      "Let buyers search by origin region, category and product",
      "Give producers and exporters a listing they control",
      "Carry origin stories and exhibitions alongside the directory",
    ],
    name: "Ethiopian Coffee Link",
    kind: "Industry directory",
    industry: "Commerce & Media",
    caps: ["web"],
    dark: true,
    summary: "A directory of verified Ethiopian coffee producers, exporters and roasters, searchable by origin and product.",
    images: [
      { src: "/work/coffee-link.webp", alt: "Ethiopian Coffee Link", pos: "top center" },
      { src: "/work/coffee-businesses.webp", alt: "Verified coffee businesses", pos: "top center" },
      { src: "/work/coffee-regions.webp", alt: "Browse by origin region", pos: "top center" },
      { src: "/work/coffee-trade.webp", alt: "Trade and export", pos: "top center" },
      { src: "/work/coffee-people.webp", alt: "The people behind the coffee", pos: "top center" },
    ],
    stack: ["Next.js", "TypeScript", "Three.js"],
  },
];

/** Shipped products without screenshots, listed by name. */
export const alsoShipped: { name: string; note: string; caps: Capability[]; repo?: string }[] = [
  { name: "Nova Engage", note: "Bulk SMS, surveys and live voting", caps: ["telecom"] },
  { name: "Telecom Class", note: "Hands-on SS7, Diameter and core-network courses", caps: ["telecom", "web"] },
  { name: "AuraMed Telemedicine", note: "Video consults and e-prescriptions", caps: ["web"] },
  { name: "Kemer Exams", note: "Auto-graded online exams", caps: ["web"] },
  { name: "KiloCart Marketplace", note: "Multi-vendor e-commerce", caps: ["web"] },
  { name: "BizPulse", note: "AI business advisor for SMEs", caps: ["mobile", "ai", "opensource"], repo: gh("bizpulse") },
  { name: "Hisab Equb", note: "Digital rotating savings groups", caps: ["mobile"] },
  { name: "Hisab Capital", note: "Lending and investor platform", caps: ["web"] },
  { name: "LAN File Share", note: "Share folders across a LAN", caps: ["desktop", "opensource"], repo: gh("LAN-File-Share") },
];

export const services = [
  {
    id: "web",
    title: "Web platforms & SaaS",
    body: "Multi-tenant products, dashboards and portals — from the data model to a polished front end.",
    tags: ["Next.js", "React", "NestJS", "PostgreSQL"],
  },
  {
    id: "mobile",
    title: "Mobile apps",
    body: "iOS and Android apps people keep installed, with offline support, payments and push.",
    tags: ["React Native", "Flutter", "Capacitor"],
  },
  {
    id: "desktop",
    title: "Desktop apps",
    body: "Native macOS apps in Swift and SwiftUI, and cross-platform apps for Windows and Mac.",
    tags: ["Swift", "SwiftUI", "Electron"],
  },
  {
    id: "ai",
    title: "AI products",
    body: "Assistants, agents, forecasting and anomaly detection, built into products that do real work.",
    tags: ["LLMs", "Agents", "MCP", "RAG"],
  },
  {
    id: "telecom",
    title: "Telecom & VAS",
    body: "SMS, USSD, charging and signalling platforms for mobile operators, built to carrier standards.",
    tags: ["SMPP", "SS7", "Diameter", "Kafka"],
  },
  {
    id: "enterprise",
    title: "ERP & operations",
    body: "Systems that run clinics, schools, pharmacies, restaurants and hotels — multi-branch and multi-role.",
    tags: ["RBAC", "Audit", "Reporting"],
  },
] as const;

export const industries: { name: Industry; line: string }[] = [
  { name: "Telecom", line: "SMS, USSD, device intelligence, rewarded ads" },
  { name: "Healthcare", line: "Clinics, pharmacies, telemedicine" },
  { name: "Education", line: "Universities, schools, AI tutoring" },
  { name: "Finance", line: "Wallets, ledgers, payments, savings groups" },
  { name: "Commerce & Media", line: "Retail, marketplaces, ads, streaming" },
  { name: "Hospitality", line: "Salons, restaurants, hotels" },
  { name: "Developer tools", line: "Mac apps, API gateways, terminals" },
];

export const process = [
  { n: "01", title: "Discover", body: "We map how your operation actually runs before writing code. A week, not a quarter." },
  { n: "02", title: "Design", body: "Flows, screens and architecture you can click through and sign off." },
  { n: "03", title: "Build", body: "Working software every week. You see real screens and real APIs, not status reports." },
  { n: "04", title: "Launch & run", body: "Deployment, monitoring and support — cloud or on-prem, under your brand." },
];

export const stackMarquee = [
  "TypeScript", "Next.js", "React", "Swift", "SwiftUI", "Kotlin", "Java", "Spring Boot",
  "NestJS", "Node.js", "Flutter", "React Native", "PostgreSQL", "ClickHouse", "Kafka",
  "Redis", "Docker", "Kubernetes", "Claude", "OpenTelemetry", "SMPP", "SS7",
];
