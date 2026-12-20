import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";
import nimbus, {
  defineConfig as defineNimbusConfig,
} from "@cloudflare/nimbus-docs";
import { tableScroll } from "@cloudflare/nimbus-docs/markdown";

const nimbusConfig = defineNimbusConfig({
  // Production origin, no trailing slash. It drives canonical URLs, absolute OG
  // image URLs, robots.txt, the sitemap, and the links in /llms.txt.
  site: "https://luozhouyang.com",
  title: "luozhouyang",
  description: "Documentation for open-source projects by luozhouyang.",
  locale: "en",
  github: "https://github.com/luozhouyang/luozhouyang.com",
  socialImageAlt: "luozhouyang documentation",
  sidebar: {
    items: [
      { label: "Home", link: "/" },
      { label: "Etsy Go SDK", autogenerate: { directory: "etsy-go" } },
      { label: "AnyAPI Go SDK", autogenerate: { directory: "anyapi-go" } },
      { label: "Amazon SP-API Go SDK", autogenerate: { directory: "amazon-sp-go" } },
    ],
  },
});

export default defineConfig({
  output: "static",
  adapter: cloudflare({ prerenderEnvironment: "node" }),
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    nimbus(nimbusConfig, {
      rules: {
        "nimbus/frontmatter-shape": "error",
        "nimbus/internal-link": "error",
      },
      markdown: {
        hastPlugins: [tableScroll()],
        features: { headingAttributes: true },
      },
    }),
  ],
});
