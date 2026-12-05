import { MetaRecord } from "nextra";

const DOCS_ITEMS: MetaRecord = {
  index: "Start Here",
  "--guided-paths": { type: "separator", title: "Guided paths" },
  "Career-Plan": { display: "children" },
  sre: "SRE",
  infrastructure: "Infrastructure",
  devops: "DevOps",
  platform: "Platform Engineering",
  ai: "AI for Engineering",
  "--practice": { type: "separator", title: "Engineering practice" },
  DevSecOps: "Delivery & Operations",
  Tools: "Tools & Runbooks",
  Security: "Security",
  "System-Design": "Systems Design",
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
  "claude-code": "Claude Code",
  codex: "Codex",
  "agent-concepts": "Agent Concepts",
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
  about: {
    type: "page",
    title: "Resume",
    theme: { layout: "full", toc: false, timestamp: false },
  },
  projects: { type: "page", title: "Projects" },
  labs: { type: "page", title: "Labs" },
  notes: {
    type: "menu",
    title: "Notes",
    items: {
      blog: { title: "Blog", href: "/blog" },
      learn: { title: "Learn", href: "/docs" },
      ai: { title: "AI for Engineering", href: "/docs/ai" },
    },
  },
  docs: {
    type: "page",
    title: "Learn",
    display: "hidden",
    items: DOCS_ITEMS,
  },
  ai: {
    type: "page",
    title: "AI",
    display: "hidden",
    items: AI_ITEMS,
  },
  "field-notes": {
    type: "page",
    title: "Field Notes",
    display: "hidden",
  },
  blog: { type: "page", title: "Blog", display: "hidden" },
};

export default globalMeta;
