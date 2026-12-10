// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Adresse finale du site (sert aux balises SEO et au sitemap)
  site: "https://yoannlcf.github.io",
  trailingSlash: "always",
  markdown: {
    // Coloration du code dans les notes, en clair et en sombre
    shikiConfig: { themes: { light: "github-light", dark: "github-dark" } },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "fr",
        locales: { fr: "fr-FR", en: "en-US" },
      },
    }),
  ],
});
