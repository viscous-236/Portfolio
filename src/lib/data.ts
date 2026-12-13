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
    "Full-stack and backend developer specializing in distributed systems, AI agents, and scalable backend architectures, with additional experience in smart contract development. Experienced in building production-grade microservices, RESTful APIs, multi-agent AI workflows, and RAG-based systems using Node.js, FastAPI, PostgreSQL, and modern web technologies. 2× hackathon winner.",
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
  { label: "leetcode solved", value: 250, suffix: "+", note: "dsa daily driver" },
  { label: "production apps", value: 3, suffix: "+", note: "shipped to clients" },
  { label: "technologies", value: 15, suffix: "+", note: "across the stack" },
];

export const skillPanels = [
  {
    id: "core.languages",
    stat: "09",
    spark: "0,14 8,10 16,12 24,6 32,9 40,4 48,7 56,2 64,5",
    chips: ["C", "C++", "JavaScript", "TypeScript", "Python", "Solidity", "HTML", "CSS", "Bash"],
  },
  {
    id: "runtimes.frameworks",
    stat: "12",
    spark: "0,12 8,13 16,9 24,11 32,6 40,8 48,4 56,6 64,3",
    chips: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "Fastify",
      "MongoDB",
      "REST APIs",
      "FastAPI",
      "React Native",
      "PostgreSQL",
      "Prisma",
      "Redis",
    ],
  },
  {
    id: "ops.observability",
    stat: "11",
    spark: "0,10 8,6 16,11 24,5 32,9 40,3 48,8 56,4 64,6",
    chips: [
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "CI/CD",
      "Terraform",
      "OpenTelemetry",
      "Prometheus",
      "Grafana",
      "Jaeger",
      "Nginx",
      "Linux",
    ],
  },
  {
    id: "ai.systems",
    stat: "05",
    spark: "0,13 8,8 16,10 24,4 32,7 40,5 48,2 56,6 64,1",
    chips: ["LLMs", "AI Agents", "RAG", "LangGraph", "Vector Databases"],
  },
  {
    id: "onchain.contracts",
    stat: "07",
    spark: "0,11 8,7 16,13 24,9 32,4 40,10 48,5 56,8 64,3",
    chips: [
      "Smart Contracts (Solidity)",
      "Ethereum",
      "DeFi Protocols",
      "Uniswap v4 Hooks",
      "Web3",
      "Hardhat",
      "Monad",
    ],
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
    org: "AI Lab 10x",
    role: "Backend Intern",
    period: "Nov 2026 – Present",
    left: 87.5,
    width: 12.5,
    color: "#4ade80",
    duration: "ongoing",
    ongoing: true,
    points: [],
  },
  {
    org: "SG IT INFOTECH PVT. LTD.",
    role: "Internship - Full Stack · Remote",
    period: "Mar 2026 – May 2026",
    left: 63.0,
    width: 11.1,
    color: "#a7ecc3",
    duration: "3 mo",
    points: [
      "Reduced page load time by ~35% by optimizing database queries and implementing caching strategies across 3+ production-grade full-stack applications built with React.js, Node.js, PostgreSQL, and Prisma",
      "Delivered 3+ production-grade full-stack applications to clients by implementing secure authentication, RESTful APIs, optimized database schemas, and CI/CD deployment workflows using React.js, Node.js, PostgreSQL, and Prisma",
    ],
  },
  {
    org: "LUSIP · LNMIIT",
    role: "Research Intern – DeFi & Smart Contracts · Jaipur, India",
    period: "May 2025 – Jul 2025",
    left: 25.9,
    width: 11.1,
    color: "#2fae6e",
    links: [
      {
        label: "certificate",
        href: "https://drive.google.com/file/d/1nkVoPn8S9EcAiZza-6b8lyPQA6QU9lmh/view?usp=sharing",
      },
    ],
    duration: "3 mo",
    points: [
      "Analyzed 10+ DeFi research papers on AMM design, liquidity provisioning, and protocol security, producing a comparative study of flash loan attack vectors and mitigation strategies",
    ],
  },
  {
    org: "Cipher · LNMIIT",
    role: "Lead (prev. Member) – LNMHACKS · Jaipur, India",
    period: "Oct 2024 – Present",
    left: 0,
    width: 97.5,
    color: "#d2f5da",
    duration: "ongoing",
    ongoing: true,
    points: [
      "Led organization of LNMHACKS 9.0, the college's flagship annual hackathon, after contributing for 2 years to Web3 workshops and hackathon operations and being promoted to Lead in 2026",
    ],
  },
];

export const traceAxis = [
  { label: "Oct ’24", at: 0 },
  { label: "Jan ’25", at: 11.1 },
  { label: "Jan ’26", at: 55.6 },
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
    id: "cascade-os",
    index: "P·01",
    name: "CascadeOS",
    tagline: "Payment-Aware Construction Delivery OS",
    status: "LIVE",
    pulse: true,
    color: "#7ee2a8",
    metrics: [
      "Linked project schedules to cash flow using a Kahn's algorithm dependency engine and PayPal Invoicing/Orders v2: an unpaid milestone invoice triggers a downstream cost calculation ($5,100 in the demo) and reroutes idle crews to ready tasks, while partial payments release only the $1,396 materials portion of a $4,500 invoice",
      "Kept the LLM away from money movement with a 10-invariant fail-closed policy engine, SHA-256 fingerprint-bound approvals, and an append-only SQLite audit log, and used Channel3 price checks to block a 28.95% supplier markup, saving $564 in the demo",
    ],
    tech: ["LLMs", "PayPal API", "SQLite", "Policy Engine", "Channel3"],
    links: [
      { label: "live", href: "https://cascaseos.onrender.com/" },
      { label: "github", href: "https://github.com/viscous-236/cascaseOS" },
      { label: "demo", href: "https://www.youtube.com/watch?v=cwtKS8jz7tI" },
    ],
  },
  {
    id: "ralph-hq",
    index: "P·02",
    name: "Ralph HQ",
    tagline: "Cross-Chain MEV Protection Network",
    status: "LIVE",
    pulse: true,
    color: "#4ade80",
    metrics: [
      "Reduced simulated MEV exposure by ~80% by building a decentralized AI security network with TEE-based AI agents to detect sandwich attacks, oracle manipulation, and flash-loan exploits across 3+ chains",
      "Achieved sub-100ms alert latency by engineering automated mitigation with Uniswap v4 Hooks while monitoring cross-chain mempools and liquidity pools in real time",
    ],
    tech: ["AI Agents", "TEE", "Security", "Uniswap V4"],
    links: [
      { label: "live", href: "https://ralph-hq.vercel.app/" },
      { label: "github", href: "https://github.com/viscous-236/Ralph_hq" },
    ],
  },
  {
    id: "agent-liquidity-network",
    index: "P·03",
    name: "Agent Liquidity Network",
    tagline: "The decentralized protocol for agent-to-agent flash loans",
    status: "LIVE",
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
    id: "dora-ai",
    index: "P·04",
    name: "DORA-AI",
    tagline: "DAO Governance Assistant · Chrome extension",
    status: "★ WINNER · FBI",
    color: "#2fae6e",
    metrics: [
      "Improved recommendation accuracy by ~60% over keyword search by indexing and embedding 500+ governance forum posts into a vector database for semantic retrieval",
      "Generated evidence-backed voting recommendations for governance discussions by building a Chrome extension powered by RAG and LLMs",
    ],
    tech: ["AI/ML", "RAG", "Vector DB", "Chrome Ext"],
    links: [
      { label: "github", href: "https://github.com/viscous-236/DORA-AI" },
      { label: "demo", href: "https://youtu.be/4cCRjDbUzus" },
    ],
  },
  {
    id: "reflectra",
    index: "P·05",
    name: "Reflectra",
    tagline: "Privacy-First AI Emotional Wellness Companion",
    status: "OPERATIONAL",
    color: "#d2f5da",
    metrics: [
      "Achieved ~92% emotion-classification accuracy by developing an NLP-based sentiment analysis and speech-transcription pipeline with React Native and FastAPI",
      "Built a 5-agent AI architecture comprising Reflection, Pattern, Coach, Session, and Burst agents to provide journaling, voice capture, mood tracking, and personalized insights",
    ],
    tech: ["React Native", "FastAPI", "AI Agents", "NLP"],
    links: [{ label: "github", href: "https://github.com/viscous-236/SilentSpiral" }],
  },
  {
    id: "trendtap",
    index: "P·06",
    name: "TrendTap",
    tagline: "Social Prediction Market · Monad Testnet",
    status: "WINNER · NODEOPS",
    color: "#1f9455",
    metrics: [
      "Built a social prediction platform on Monad Testnet with ERC-20 TREND token staking, designing 3 smart contracts for prediction markets, staking pools, and leaderboard rewards",
    ],
    tech: ["Social", "Prediction Markets", "Monad", "Smart Contracts"],
    links: [{ label: "github", href: "https://github.com/viscous-236/Socify" }],
  },
];
export const education = {
  school: "The LNM Institute of Information Technology",
  detail: "B.Tech — Computer Science & Engineering",
  period: "2024 – Present",
  place: "Jaipur, India",
};
