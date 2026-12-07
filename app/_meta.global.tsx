import { MetaRecord } from "nextra";

const DOCS_ITEMS: MetaRecord = {
  index: {
    title: "Start Here",
    theme: { layout: "full", toc: false, timestamp: false },
  },
  "--guided-paths": { type: "separator", title: "Guided paths" },
  "Career-Plan": { display: "children" },
  devops: "DevOps",
  sre: "SRE",
  infrastructure: "Cloud Engineering",
  platform: "Platform Engineering",
  "--ai": { type: "separator", title: "AI" },
  ai: "AI for Engineering",
  "--practice": { type: "separator", title: "Engineering practice" },
  DevSecOps: "Delivery & Operations",
  Tools: "Tools & Runbooks",
  Security: "Security",
  "System-Design": "Systems Design",
  labs: "Labs",
  "--foundations": { type: "separator", title: "Foundations" },
  Network: "Networking",
  Database: "Databases",
  Coding: "Programming",
  Algorithms: "Algorithms",
  Hardware: "Computer Hardware",
  "--archive": { type: "separator", title: "More from the archive" },
  OMSCS: "Graduate Coursework",
  projects: { display: "hidden" },
};

const AI_ITEMS: MetaRecord = {
  index: "Overview",
  basics: "AI, ML, and LLMs",
  "model-landscape": "Comparing AI Models",
  "agent-concepts": "Agent Concepts",
  "claude-code": "Claude Code",
  codex: "Codex",
  "agent-architectures": "Agent Architectures",
  "ai-sdlc-pr": "AI Across the SDLC and PRs",
  "always-on-agents": "Always-on Agents",
  "agent-autoloop": "Agent Autoloop Study",
};

const globalMeta = {
  index: {
    type: "page",
    title: "Home",
    display: "hidden",
    theme: {
      layout: "full",
      toc: false,
      timestamp: false,
    },
  },
  docs: {
    type: "page",
    title: "Learn",
    items: DOCS_ITEMS,
  },
  blog: { type: "page", title: "Blog" },
  projects: { type: "page", title: "Projects" },
  ai: {
    type: "page",
    title: "AI",
    display: "hidden",
    items: AI_ITEMS,
  },
  labs: { type: "page", title: "Labs", display: "hidden" },
  "field-notes": {
    type: "page",
    title: "Field Notes",
    display: "hidden",
  },
};

export default globalMeta;
