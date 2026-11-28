import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://hskamloops.ca",
  base: "/",
  trailingSlash: "always",
  compressHTML: true,
  build: {
    inlineStylesheets: "auto",
  },
});
