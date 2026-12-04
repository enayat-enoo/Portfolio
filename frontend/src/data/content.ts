/*
  All copy lives here. Edit this file, not the components.
  Every claim comes from the April 2026 resume. Entries marked EDIT are wording
  drafted around a resume line, so check them against what actually happened.
*/

export const profile = {
  name: "MD ENAYAT ANSARI",
  email: "enayatansari33@gmail.com",
  phone: "+91 9074932835",
  phoneHref: "tel:+919074932835",
  location: "Rourkela, Odisha",
  domain: "enayat.in",
  github: "https://github.com/enayat-enoo",
  githubLabel: "github.com/enayat-enoo",
  linkedin: "https://www.linkedin.com/in/md-enayat-ansari-856667228",
  linkedinLabel: "in/md-enayat-ansari-856667228",
  resume: "/Md_Enayat_Ansari_Resume.pdf",
};

export const nav = [
  { href: "#work", label: "01. Dispatched Work" },
  { href: "#lab", label: "02. Systems Lab & Products" },
  { href: "#postmortems", label: "03. Architecture & Postmortems" },
  { href: "#stack", label: "04. Tech Stack Ledger" },
  { href: "#research", label: "05. Research & Benchmarks" },
  { href: "#dispatch", label: "06. Dossier & Dispatch" },
];

/* ---------- Hero ---------- */

export const hero = {
  title: "I engineer resilient full‑stack systems and eliminate production bottlenecks.",
  lede: "Full stack engineer on VLIV HRMS, a multi-tenant HR platform in production. I cut its frontend bundle from 58 MB to 1.4 MB, shrank a 25–30 MB API response to a few KB, and shipped a RAG chatbot, facial biometric attendance and tenant email automation.",
};

export const telemetry: { k: string; v: string }[] = [
  { k: "Location", v: "Rourkela, Odisha" },
  { k: "Base platform", v: "Venturesathi, VLIV HRMS" },
  { k: "Graduation", v: "M.Tech (2026), CGPA 7.79" },
  { k: "Availability", v: "Open to full-time roles. Can relocate across India." },
];

export interface Plaque {
  tag: string;
  delta: string;
  before: string;
  after: string;
  /** after / before, drawn to scale (minimum width applied in CSS) */
  ratio: number;
  rows: { k: string; before: string; after: string }[];
  cause: string;
}

export const plaques: Plaque[] = [
  {
    tag: "PLAQUE A // FRONTEND BUNDLE",
    delta: "~97% SMALLER",
    before: "58 MB",
    after: "1.4 MB",
    ratio: 1.4 / 58,
    rows: [{ k: "First load", before: "30+ seconds", after: "Under 1 second" }],
    cause:
      "Profiled the 58 MB production bundle. Wildcard react-icons imports (~37 MB) became named imports, the 8 MB country-state-city library now loads on demand, and role-based screens are code-split with dynamic imports.",
  },
  {
    tag: "PLAQUE B // API RESPONSE",
    delta: "REQUIRED FIELDS ONLY",
    before: "25–30 MB",
    after: "a few KB",
    ratio: 0.0002,
    rows: [{ k: "Page load", before: "2–3 minutes", after: "Under 2 seconds" }],
    cause:
      "An API was returning far more data than the screen used. It now returns only the fields each response needs.",
  },
];

/* ---------- 01 Work ---------- */

export const job = {
  company: "Venturesathi",
  platform: "VLIV HRMS",
  role: "Junior Web Developer",
  dates: "April 2026 – Present",
  place: "Rourkela, Odisha",
  stack: "PERN, AWS SES/SNS, MediaPipe, RAG",
  summary:
    "VLIV HRMS is a multi-tenant, role-based HRMS platform built on React, Node.js, Express, PostgreSQL and AWS. This is what I've shipped on it.",
};

export interface Spec {
  id: string;
  domain: string;
  tag: string;
  title: string;
  body: string;
  foot: string;
}

export const specs: Spec[] = [
  {
    id: "SPEC 01",
    domain: "INTELLIGENCE",
    tag: "RAG PIPELINE",
    title: "AI chatbot with RAG",
    body: "An ingestion pipeline feeds a vector database. Cosine-similarity retrieval and LLM tool calling let the chatbot answer general questions and logged-in, user-specific ones.",
    foot: "STACK: Vector search, LLM tool calling",
  },
  {
    id: "SPEC 02",
    domain: "INFRASTRUCTURE",
    tag: "AWS SES MULTI-TENANT",
    title: "Automated domain provisioning",
    body: "I automated multi-tenant AWS SES domain configuration on my own. Companies provision their own email domains programmatically, with validation guards.",
    foot: "BUILT INDEPENDENTLY",
  },
  {
    id: "SPEC 03",
    domain: "COMPUTER VISION",
    tag: "BROWSER + SERVER",
    title: "Biometric attendance",
    body: "Face detection runs in the browser with Google MediaPipe. The server verifies with YuNet for detection and SFace for recognition. It replaced face-api.js and performs better.",
    foot: "BUILT AND DEPLOYED",
  },
  {
    id: "SPEC 04",
    domain: "MESSAGING",
    tag: "TEAM BUILD",
    title: "Internal mail system",
    body: "Contributed to a Gmail/Outlook-style mail system built by the team: thread visibility logic, PostgreSQL mail counts and Socket.IO updates.",
    foot: "STACK: PostgreSQL, Socket.IO",
  },
];

export const alsoShipped = {
  id: "SPEC 05",
  domain: "PLATFORM",
  tag: "ALSO",
  title: "Smaller fixes and access control",
  items: [
    "Worked within the role-based access control (RBAC) model across the ESS and management portals.",
    "Fixed PostgreSQL connection exhaustion by tuning the Sequelize pool.",
    "Resolved React stale closures.",
  ],
};

export const freelance = {
  tag: "CONTRACT // FREELANCE",
  role: "Freelance Full Stack Developer",
  dates: "Late 2025 – 2026",
  status: "DEPLOYED",
  cells: [
    {
      k: "DELIVERABLE",
      title: "MERN billing and invoicing",
      body: "Tax calculation and PDF invoices.",
    },
    {
      k: "LOOKUP",
      title: "Phone-number-first customers",
      body: "Customers are found by phone number first.",
    },
    {
      k: "DEPLOYMENT",
      title: "Vercel, Railway, MongoDB Atlas",
      body: "Frontend, API and database hosted separately.",
    },
  ],
};

/* ---------- 02 Lab ---------- */

export interface Project {
  id: string;
  tag: string;
  metric: string;
  name: string;
  subtitle: string;
  stack: string;
  body: string;
  facts: string[];
  schematic: "chat" | "cache" | "slots";
  live: string;
  repo: string;
}

export const projects: Project[] = [
  {
    id: "LAB.01",
    tag: "STREAM MESH",
    metric: "50+ CONCURRENT USERS TESTED",
    name: "QuickChat",
    subtitle: "Real-time chat and video calling",
    stack: "MERN, Socket.IO, WebRTC, Redux, JWT",
    body: "Real-time chat with peer-to-peer WebRTC audio and video calling, signalled over Socket.IO.",
    facts: ["Tested with 50+ concurrent users.", "Calls run peer to peer over WebRTC."],
    schematic: "chat",
    live: "https://quick-chat-eight-eta.vercel.app/",
    repo: "https://github.com/enayat-enoo/Quickchat",
  },
  {
    id: "LAB.02",
    tag: "REAL-TIME CACHE",
    metric: "~60% FEWER DB READS",
    name: "Crypto Price Monitor",
    subtitle: "Alerting system",
    stack: "Node.js, Redis, PostgreSQL, Socket.IO",
    body: "Tracks live crypto prices and fires threshold alerts to the browser over Socket.IO.",
    facts: ["Redis caching cut database reads by about 60%.", "Alerts fire when a price crosses a threshold."],
    schematic: "cache",
    live: "https://crypto-monitor-dun.vercel.app/",
    repo: "https://github.com/enayat-enoo/crypto-price-monitor",
  },
  {
    id: "LAB.03",
    tag: "CONCURRENCY",
    metric: "ATOMIC BOOKINGS",
    name: "BookIt",
    subtitle: "Slots booking platform",
    stack: "React, Node.js, MongoDB",
    body: "Slot booking where concurrent requests for the same slot can't both succeed.",
    facts: ["Atomic MongoDB operations keep bookings conflict-free.", "Includes a promo code engine."],
    schematic: "slots",
    live: "https://book-it-beryl.vercel.app/",
    repo: "https://github.com/enayat-enoo/BookIt",
  },
];

/* ---------- 03 Postmortems: inbound mail pipeline ---------- */

export interface Stage {
  id: string;
  name: string;
  note: string;
}

export const stages: Stage[] = [
  { id: "sender", name: "SENDER", note: "external mail" },
  { id: "ses", name: "AWS SES", note: "receives for the tenant domain" },
  { id: "s3", name: "S3", note: "stores the raw message" },
  { id: "sns", name: "SNS", note: "announces the new object" },
  { id: "hook", name: "WEBHOOK", note: "Express endpoint" },
  { id: "mail", name: "MAIL MODULE", note: "PostgreSQL, Socket.IO" },
];

export interface Fault {
  id: string;
  title: string;
  /** link i joins stage i and stage i + 1 */
  link: number;
  broke: string;
  changed: string;
}

// EDIT: the three titles come from the resume. The explanations are drafted, so adjust them.
export const faults: Fault[] = [
  {
    id: "iam",
    title: "IAM ARN mismatch",
    link: 1,
    broke:
      "A permission pointed at an ARN that didn't match the resource actually in use, so one service couldn't act on the other.",
    changed:
      "Traced the ARNs end to end and corrected the references so each service is allowed exactly what it needs.",
  },
  {
    id: "s3",
    title: "S3 event trigger failures",
    link: 2,
    broke:
      "Messages reached the bucket, but the notification that should follow wasn't firing reliably.",
    changed:
      "Fixed the event configuration so every stored message produces a notification.",
  },
  {
    id: "raw",
    title: "SNS Raw Message Delivery envelope",
    link: 3,
    broke:
      "With Raw Message Delivery on, the webhook receives a different payload shape than the default SNS envelope, and parsing failed.",
    changed:
      "Made the webhook read the payload as it is delivered instead of assuming the wrapped format.",
  },
];

export const postmortemNote =
  "Debugged and stabilised in production. The same pass also covered Sequelize pool tuning for PostgreSQL connection exhaustion and React stale closures.";

/* ---------- 04 Stack ledger ---------- */

export interface StackRow {
  id: string;
  domain: string;
  items: string;
  applied: string;
  production: boolean;
}

export const stackRows: StackRow[] = [
  {
    id: "DOM.01",
    domain: "CORE AND RUNTIME",
    items:
      "JavaScript (ES6+), React.js, Node.js, Express.js, PostgreSQL, MongoDB, Redis, Socket.IO, REST APIs, JWT",
    applied: "VLIV HRMS, QuickChat, Crypto Price Monitor, BookIt",
    production: true,
  },
  {
    id: "DOM.02",
    domain: "FRONTEND INTERFACE",
    items:
      "Redux Toolkit, MUI (Material UI), Tailwind CSS, HTML5, CSS3, Code Splitting and Lazy Loading",
    applied: "VLIV HRMS bundle cut from 58 MB to 1.4 MB",
    production: true,
  },
  {
    id: "DOM.03",
    domain: "BACKEND AND DISTRIBUTED",
    items:
      "Sequelize ORM, RBAC, Nodemailer, AWS SES/SNS, WebRTC, Redis Pub/Sub",
    applied: "Tenant email domains, inbound mail pipeline, QuickChat, thesis",
    production: true,
  },
  {
    id: "DOM.04",
    domain: "AI, ML AND VISION",
    items:
      "RAG, LLM Tool Calling, Embeddings, Vector Search, Agentic AI, Google MediaPipe, YuNet, SFace",
    applied: "VLIV HRMS chatbot and biometric attendance",
    production: true,
  },
  {
    id: "DOM.05",
    domain: "CLOUD AND TOOLING",
    items:
      "Digital Ocean Spaces, Vercel, Railway, Git, Docker, ngrok, JIRA, Postman",
    applied: "VLIV HRMS, freelance billing system, personal projects",
    production: true,
  },
];

/* ---------- 05 Research ---------- */

export const thesis = {
  title:
    "Comparative Analysis of Latency and Throughput in Horizontally Scaled Real-Time Communication Architectures using Redis Pub/Sub",
  body: "I benchmarked Redis Pub/Sub on horizontally scaled Node.js instances. The question behind it is how real-time systems behave as you add servers, which is where QuickChat started.",
  programme: "M.Tech, Computer Science and Engineering",
  school: "Radharaman Institute of Technology and Science, Bhopal",
  years: "2024–2026",
  cgpa: "CGPA 7.79",
  prior: {
    degree: "B.Tech, Computer Science and Engineering",
    school: "IES College of Technology, Bhopal",
    years: "2020–2024",
    cgpa: "CGPA 7.85",
  },
  /** Add measured results here and they appear on the page. Leave empty to hide the block. */
  results: [] as { label: string; value: string }[],
};

/* ---------- 06 Dispatch ---------- */

export const dispatch = {
  title: "Ready to ship and stabilise your product.",
  body: "Open to Full Stack Developer or Software Engineer roles that need PERN depth, performance diagnosis, or AI and RAG integration. I can relocate anywhere in India.",
};
