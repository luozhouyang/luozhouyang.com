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
    scope: "section",
    items: [
      { label: "Home", link: "/" },
      { label: "Etsy Go SDK", autogenerate: { directory: "etsy-go" } },
      { label: "AnyAPI Go SDK", autogenerate: { directory: "anyapi-go" } },
      { label: "Amazon SP-API Go SDK", autogenerate: { directory: "amazon-sp-go" } },
      { label: "python-string-similarity", autogenerate: { directory: "python-string-similarity" } },
      { label: "OpenScout", autogenerate: { directory: "openscout" } },
      { label: "Fleet", autogenerate: { directory: "fleet" } },
      { label: "Fastcart", autogenerate: { directory: "fastcart" } },
      { label: "MiniGateway", autogenerate: { directory: "minigateway" } },
      {
        label: "luozhouyang's log",
        items: [
          { label: "Cloudflare", autogenerate: { directory: "logs/cloudflare" } },
          { label: "E Commerce", autogenerate: { directory: "logs/e-commerce" } },
          { label: "Kong", autogenerate: { directory: "logs/kong" } },
          { label: "中文", autogenerate: { directory: "logs/zh" } },
        ],
      },
    ],
  },
});

export default defineConfig({
  output: "static",
  redirects: {
    "/fastcart/storefront-ssr": "/fastcart/how-it-works/storefront-ssr",
    "/blog": "/logs/",
    "/blog/kong-gateway": "/logs/zh/kong/kong-gateway/",
    "/blog/lost-in-orbit": "/logs/zh/lost-in-orbit/",
    "/blog/2024/07/18/kong-gateway": "/logs/zh/kong/kong-gateway/",
  },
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
