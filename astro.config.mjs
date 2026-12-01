import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://machine-psychology-library.theonlykayla-laken.workers.dev",
  integrations: [sitemap()]
});
