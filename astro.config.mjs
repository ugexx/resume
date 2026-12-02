import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://coltonfouch.com",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Emit every script as a file so the CSP can stay script-src 'self'
      // with no 'unsafe-inline' or hashes to maintain.
      assetsInlineLimit: 0,
    },
  },
  build: {
    inlineStylesheets: "never",
  },
  markdown: {
    shikiConfig: {
      theme: "github-dark",
    },
  },
});
