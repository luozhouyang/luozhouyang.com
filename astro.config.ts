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
      { label: "Etsy Go SDK", autogenerate: { directory: "etsy-go" } },
      { label: "AnyAPI Go SDK", autogenerate: { directory: "anyapi-go" } },
      { label: "Amazon SP-API Go SDK", autogenerate: { directory: "amazon-sp-go" } },
      { label: "python-string-similarity", autogenerate: { directory: "python-string-similarity" } },
      { label: "OpenScout", autogenerate: { directory: "openscout" } },
      { label: "Fleet", autogenerate: { directory: "fleet" } },
      { label: "Fastcart", autogenerate: { directory: "fastcart" } },
      { label: "EdgeCart", autogenerate: { directory: "edgecart" } },
      { label: "larkline", autogenerate: { directory: "larkline" } },
      { label: "MiniGateway", autogenerate: { directory: "minigateway" } },
      { label: "日志", autogenerate: { directory: "logs" } },
      { label: "Etsy Go SDK", autogenerate: { directory: "en/etsy-go" } },
      { label: "AnyAPI Go SDK", autogenerate: { directory: "en/anyapi-go" } },
      { label: "Amazon SP-API Go SDK", autogenerate: { directory: "en/amazon-sp-go" } },
      { label: "python-string-similarity", autogenerate: { directory: "en/python-string-similarity" } },
      { label: "OpenScout", autogenerate: { directory: "en/openscout" } },
      { label: "Fleet", autogenerate: { directory: "en/fleet" } },
      { label: "Fastcart", autogenerate: { directory: "en/fastcart" } },
      { label: "EdgeCart", autogenerate: { directory: "en/edgecart" } },
      { label: "larkline", autogenerate: { directory: "en/larkline" } },
      { label: "MiniGateway", autogenerate: { directory: "en/minigateway" } },
      { label: "Logs", autogenerate: { directory: "en/logs" } },
    ],
  },
});

export default defineConfig({
  output: "static",
  redirects: {
    "/blog": "/logs/",
    "/blog/kong-gateway": "/logs/kong/kong-gateway/",
    "/blog/lost-in-orbit": "/logs/lost-in-orbit/",
    "/blog/2024/07/18/kong-gateway": "/logs/kong/kong-gateway/",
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
