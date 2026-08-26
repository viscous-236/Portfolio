export const profile = {
  name: "Vaibhav Goyal",
  handle: "viscous-236",
  hostname: "vaibhav@prod",
  email: "vaibhavgoyal2310066@gmail.com",
  github: "https://github.com/viscous-236",
  linkedin: "https://www.linkedin.com/in/vaibhav-goyal-433249319/",
  leetcode: "https://leetcode.com/u/viscous-236/",
  location: "Jaipur, IN",
  summary:
    "Full-stack and backend developer focused on distributed systems and AI-powered apps — production microservices, multi-agent AI pipelines, RAG systems, and smart contracts. 2× hackathon winner.",
  roles: [
    "Full-Stack Engineer",
    "Backend · Distributed Systems",
    "AI Agent Architect",
    "Smart Contract Developer",
  ],
};

export const statusStrip = [
  { k: "NODE", v: "jaipur·in" },
  { k: "STATUS", v: "open-to-work", live: true },
  { k: "WINS", v: "2× hackathons" },
  { k: "ALERT_LATENCY", v: "<100ms" },
];

export const heroStats = [
  { label: "hackathon wins", value: 2, suffix: "×", note: "LNMHACKS · FBI · NodeOps" },
  { label: "leetcode solved", value: 230, suffix: "+", note: "dsa daily driver" },
  { label: "production apps", value: 3, suffix: "+", note: "shipped to clients" },
  { label: "technologies", value: 15, suffix: "+", note: "across the stack" },
];

export const skillPanels = [
  {
    id: "core.languages",
    stat: "08",
    spark: "0,14 8,10 16,12 24,6 32,9 40,4 48,7 56,2 64,5",
    chips: ["C", "C++", "TypeScript", "JavaScript", "Python", "Solidity", "Bash", "HTML/CSS"],
  },
  {
    id: "runtimes.frameworks",
    stat: "12+",
    spark: "0,12 8,13 16,9 24,11 32,6 40,8 48,4 56,6 64,3",
    chips: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "Fastify",
      "FastAPI",
      "React Native",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "MongoDB",
      "REST APIs",
    ],
  },
  {
    id: "ops.observability",
    stat: "12",
    spark: "0,10 8,6 16,11 24,5 32,9 40,3 48,8 56,4 64,6",
    chips: [
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "CI/CD",
      "Terraform",
      "Kubernetes*",
      "Nginx",
      "Linux",
      "OpenTelemetry",
      "Prometheus",
      "Grafana",
      "Jaeger",
    ],
  },
  {
    id: "ai.systems",
    stat: "04",
    spark: "0,13 8,8 16,10 24,4 32,7 40,5 48,2 56,6 64,1",
    chips: ["LLMs", "Multi-Agent Pipelines", "RAG", "Vector Databases"],
  },
  {
    id: "onchain.contracts",
    stat: "07",
    spark: "0,11 8,7 16,13 24,9 32,4 40,10 48,5 56,8 64,3",
    chips: ["Solidity", "Ethereum", "DeFi Protocols", "Uniswap v4 Hooks", "Hardhat", "Monad", "Web3"],
  },
];

export type Trace = {
  org: string;
  role: string;
  period: string;
  left: number;
  width: number;
  color: string;
  duration: string;
  ongoing?: boolean;
  points: string[];
  links?: { label: string; href: string }[];
};

export const traces: Trace[] = [
  {
    org: "SG IT INFOTECH PVT. LTD.",
    role: "Full Stack Intern · Remote",
    period: "Mar 2026 – May 2026",
    left: 73.9,
    width: 13.1,
    color: "#a7ecc3",
    duration: "3 mo",
    points: [
      "Reduced page load time by ~35% via query optimization and caching across 3+ production full-stack apps (React, Node.js, PostgreSQL, Prisma)",
      "Delivered 3+ client applications with secure auth, RESTful APIs, optimized schemas, and CI/CD deployment workflows",
    ],
  },
  {
    org: "Uniswap Hook Incubator 6.0",
    role: "Cohort Member · Uniswap Foundation · Remote",
    period: "Jul 2025 – Sep 2025",
    left: 39.1,
    width: 13.1,
    color: "#4ade80",
    duration: "3 mo",
    points: [
      "Selected for the Uniswap onchain developer program",
      "Built custom Uniswap v4 Hooks in Solidity for advanced liquidity management and MEV protection",
    ],
  },
  {
    org: "LUSIP · LNMIIT",
    role: "Research Intern — DeFi & Smart Contracts · Jaipur",
    period: "May 2025 – Jul 2025",
    left: 30.4,
    width: 13.1,
    color: "#2fae6e",
    links: [
      {
        label: "certificate",
        href: "https://drive.google.com/file/d/1nkVoPn8S9EcAiZza-6b8lyPQA6QU9lmh/view?usp=sharing",
      },
    ],
    duration: "3 mo",
    points: [
      "Analyzed 10+ DeFi research papers on AMM design, liquidity provisioning, and protocol security",
      "Produced a comparative study of flash loan attack vectors and mitigation strategies",
    ],
  },
  {
    org: "Cipher · LNMIIT",
    role: "Lead (prev. Member) — LNMHACKS · Jaipur",
    period: "Oct 2024 – Present",
    left: 0,
    width: 97.5,
    color: "#d2f5da",
    duration: "ongoing",
    ongoing: true,
    points: [
      "Leading organization of LNMHACKS 9.0, the college flagship annual hackathon",
      "Promoted to Lead in 2026 after 2 years running Web3 workshops and hackathon operations",
    ],
  },
];

export const traceAxis = [
  { label: "Oct ’24", at: 0 },
  { label: "Jan ’25", at: 13 },
  { label: "Jan ’26", at: 65.2 },
  { label: "now", at: 100 },
];

export type Project = {
  id: string;
  index: string;
  name: string;
  tagline: string;
  status: string;
  pulse?: boolean;
  color: string;
  metrics: string[];
  tech: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "ralph-hq",
    index: "P·01",
    name: "Ralph HQ",
    tagline: "DeFi security infrastructure · verifiable TEE agents",
    status: "LIVE",
    pulse: true,
    color: "#4ade80",
    metrics: [
      "Verifiable AI agents running inside TEEs defend DeFi liquidity against sandwich attacks, oracle manipulation, flash-loan exploits, front-running, JIT liquidity abuse, price impact manipulation, and cross-chain arbitrage",
      "Continuously monitors cross-chain mempools, liquidity pools, and oracle prices — then autonomously executes defensive actions via Uniswap v4 Hooks",
      "Security-as-a-Session: deposit once into a Yellow Network session, agents monitor continuously at 0.001 USDC per action off-chain — 1,000+ protection actions for under $1 and a single gas payment",
    ],
    tech: ["AI Agents", "TEE", "Security", "Uniswap V4", "Yellow Network"],
    links: [
      { label: "live", href: "https://ralph-hq.vercel.app/" },
      { label: "github", href: "https://github.com/viscous-236/Ralph_hq" },
    ],
  },
  {
    id: "agent-liquidity-network",
    index: "P·02",
    name: "Agent Liquidity Network",
    tagline: "The decentralized protocol for agent-to-agent flash loans",
    status: "NEW",
    pulse: true,
    color: "#a7ecc3",
    metrics: [
      "AI agents access instant liquidity through flash loans secured by x402 micropayments — borrow, execute, and repay in a single atomic transaction",
      "Lenders deposit USDC or WMON into an ERC-4626 vault and earn interest on every flash loan; an on-chain ERC-8004 agent registry matches borrowers with optimal lenders by liquidity and utilization",
      "Trustless, non-custodial settlement engine designed for capital efficiency",
    ],
    tech: ["AI Agents", "Flash Loans", "x402", "ERC-4626", "DeFi"],
    links: [
      { label: "live", href: "https://aln-ten.vercel.app/" },
      { label: "github", href: "https://github.com/viscous-236/aln" },
    ],
  },
  {
    id: "reconciliation-engine",
    index: "P·03",
    name: "Agentic Reconciliation Engine",
    tagline: "Ledger-backed payment reconciliation · multi-agent architecture",
    status: "DEPLOYING",
    pulse: true,
    color: "#7ee2a8",
    metrics: [
      "Building a ledger-backed payment reconciliation platform that investigates stuck and ambiguous transactions caused by distributed payment failures — maintaining consistency under retries, duplicate events, and partial failures",
      "Safety-gated multi-agent architecture: agents gather evidence and propose cited resolutions but cannot modify the ledger or execute financial actions — deterministic execution is isolated behind human and policy approval with an append-only audit trail",
      "Containerizing and migrating to Kubernetes with Docker, FastAPI, Node.js, PostgreSQL, and Next.js — implementing service discovery, NGINX Ingress, RBAC, NetworkPolicies, health probes, resource management, and local cluster testing",
    ],
    tech: ["FastAPI", "Node.js", "PostgreSQL", "Docker", "Kubernetes", "AI Agents"],
    links: [
      { label: "github", href: "https://github.com/viscous-236/agentic-reconciliation-engine" },
    ],
  },
  {
    id: "dora-ai",
    index: "P·04",
    name: "DORA-AI",
    tagline: "AI-powered DAO governance analysis · Chrome extension",
    status: "★ WINNER · FBI",
    color: "#2fae6e",
    metrics: [
      "Universal Chrome extension delivering delegate-grade analysis of DAO governance proposals",
      "Retrieval-Augmented Generation plus x402 micropayments produce risk-aware, evidence-backed vote recommendations — less cognitive load, better governance decisions",
    ],
    tech: ["AI/ML", "RAG", "DAO", "Chrome Ext"],
    links: [
      { label: "demo", href: "https://youtu.be/4cCRjDbUzus" },
      { label: "github", href: "https://github.com/viscous-236/DORA-AI" },
    ],
  },
  {
    id: "reflectra",
    index: "P·05",
    name: "Reflectra",
    tagline: "Privacy-first AI emotional wellness companion",
    status: "OPERATIONAL",
    color: "#d2f5da",
    metrics: [
      "React Native + FastAPI companion for journaling, voice capture, mood tracking, and personalized insights",
      "5-agent architecture — Reflection · Pattern · Coach · Session · Burst",
      "Key achievement: ~92% emotion-classification accuracy from the NLP sentiment analysis and speech-transcription pipeline",
    ],
    tech: ["React Native", "FastAPI", "AI Agents", "NLP"],
    links: [{ label: "github", href: "https://github.com/viscous-236/SilentSpiral" }],
  },
  {
    id: "trendtap",
    index: "P·06",
    name: "TrendTap",
    tagline: "Social prediction app — predict viral, earn TREND",
    status: "WINNER · NODEOPS",
    color: "#1f9455",
    metrics: [
      "Mobile-first platform: watch videos, predict which content goes viral, and earn TREND tokens for accurate predictions",
      "Built on Monad testnet with incentive flows for both predictors and creators",
    ],
    tech: ["Social", "Prediction Markets", "Monad", "Mobile-first"],
    links: [{ label: "github", href: "https://github.com/viscous-236/Socify" }],
  },
];
export const education = {
  school: "The LNM Institute of Information Technology",
  detail: "B.Tech — Computer Science & Engineering",
  period: "2024 – Present",
  place: "Jaipur, India",
};
