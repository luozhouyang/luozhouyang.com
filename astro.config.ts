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
  api: [
    {
      collection: "api",
      spec: "./src/api/openapi.yaml",
      routes: {
        convention: "resource-action-v2",
        operations: {
          retrieveStorefrontConfig: "storefront-config",
          listStorefrontProducts: "store/products",
          retrieveStorefrontProduct: "store/products/retrieve",
          listStorefrontCategories: "store/categories",
          listStorefrontCollections: "store/collections",
          listStorefrontRegions: "store/regions",
          retrieveStorefrontDetails: "store/storefront",
          createStorefrontCart: "store/carts",
          retrieveStorefrontCart: "store/carts/retrieve",
          updateStorefrontCart: "store/carts/update",
          addStorefrontCartLineItem: "store/carts/line-items/add",
          updateStorefrontCartLineItem: "store/carts/line-items/update",
          removeStorefrontCartLineItem: "store/carts/line-items/remove",
          addStorefrontShippingMethod: "store/carts/shipping-methods/add",
          removeStorefrontShippingMethod: "store/carts/shipping-methods/remove",
          applyStorefrontPromotion: "store/carts/promotions/apply",
          removeStorefrontPromotion: "store/carts/promotions/remove",
          setStorefrontCartCustomer: "store/carts/customer/set",
          redeemStorefrontGiftCard: "store/gift-cards/redeem",
          removeStorefrontCartGiftCard: "store/carts/gift-cards/remove",
          clearStorefrontCartGiftCardSessions: "store/carts/gift-cards/clear-payment-sessions",
          listStorefrontShippingOptions: "store/shipping-options",
          createStorefrontPaymentCollection: "store/payment-collections",
          retrieveStorefrontPaymentCollection: "store/payment-collections/retrieve",
          createStorefrontPaymentSession: "store/payment-sessions/create",
          authorizeStorefrontPaymentSession: "store/payment-sessions/authorize",
          listStorefrontPaymentProviders: "store/payment-providers",
          completeStorefrontCart: "store/carts/complete",
          retrieveStorefrontOrder: "store/orders/retrieve",
          claimStorefrontOrder: "store/orders/claim",
          listStorefrontOrderGiftCards: "store/orders/gift-cards",
          revealStorefrontOrderGiftCard: "store/orders/gift-cards/reveal",
          retrieveStorefrontCustomer: "store/customer/retrieve",
          ensureStorefrontCustomer: "store/customer/ensure",
          listStorefrontCustomerOrders: "store/customer/orders",
          createStorefrontCustomerAddress: "store/customer/addresses/create",
          updateStorefrontCustomerAddress: "store/customer/addresses/update",
          deleteStorefrontCustomerAddress: "store/customer/addresses/remove",
          listStorefrontPluginUi: "store/plugins/ui",
          submitStorefrontPluginForm: "store/plugins/forms/submit",
          retrieveStorefrontTheme: "storefront/theme",
          retrieveStorefrontThemeAsset: "storefront/themes/assets/retrieve",
        },
      },
    },
  ],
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
      { label: "EdgeCart", autogenerate: { directory: "edgecart" } },
      { label: "EdgeCart API", link: "/api" },
    ],
  },
});

export default defineConfig({
  output: "static",
  redirects: {
    "/fastcart/storefront-ssr": "/fastcart/how-it-works/storefront-ssr",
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
