import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://sanjeevrawal.github.io",
  base: "/Northstar",
  trailingSlash: "always",
  integrations: [
    sitemap({
      changefreq: "weekly",
      priority: 0.7,
      lastmod: new Date()
    })
  ],
  markdown: {
    shikiConfig: {
      theme: "github-dark"
    }
  }
});
