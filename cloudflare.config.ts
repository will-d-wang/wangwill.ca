import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "will-d-wang",
    compatibilityDate: "2026-12-06",
    workersDev: true,
    domains: ["wangwill.ca", "www.wangwill.ca"],
  },
});
