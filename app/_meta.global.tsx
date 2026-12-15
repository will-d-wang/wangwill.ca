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
  "cloud-security": "Cloud & Platform Security",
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
  ai: { display: "hidden" },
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
  ai: {
    type: "page",
    title: "AI",
  },
  blog: { type: "page", title: "Blog" },
  projects: { type: "page", title: "Projects" },
  labs: { type: "page", title: "Labs", display: "hidden" },
  "field-notes": {
    type: "page",
    title: "Field Notes",
    display: "hidden",
  },
};

export default globalMeta;
