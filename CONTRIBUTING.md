# Contributing to luozhouyang.com

This repository contains both the personal homepage and the unified
documentation site for luozhouyang's projects. The homepage is a custom Astro
app; documentation pages are built with [Cloudflare Nimbus](https://nimbus-docs.com)
in the same Astro project.

## Before you write docs

- Read the SDK source and README in the corresponding project repository before
  documenting behavior; document only what exists in the current code.
- Each project's docs live in `src/content/docs/<project>/` and are served at
  `/<project>/`. Existing projects: `etsy-go`, `anyapi-go`, `amazon-sp-go`,
  `python-string-similarity`, `openscout`, `fleet`, `fastcart`, `larkline`,
  `minigateway`, and `logs`. English mirrors live under `src/content/docs/en/<project>/`.
- Keep pages focused on the SDK: install, quickstart, authentication,
  configuration, results/errors, generated API surface, and regeneration.
- Do not commit secrets, real credentials, tokens, or real customer data.

## Page format

Every docs page needs `title` and `description` frontmatter:

```mdx
---
title: Quickstart
description: Install etsy-go, create a client, and make a first API call.
sidebar:
  order: 1
---
```

- Do not repeat the title as an H1; the layout renders it from `title`.
- Use Nimbus components: `<Aside>`, `<Steps>`, `<CardGrid>`, `<Card>`,
  `<Tabs>`, `<PackageManagers>`.
- Link with root-relative paths including the project prefix, such as
  `/etsy-go/quickstart/`.
- Keep code blocks copy-pasteable and label the language.
- MDX treats raw `<` and `{` as JSX; put angle-bracket URLs in Markdown links or
  inline code.

## Adding a project docs section

1. Create `src/content/docs/<project>/index.mdx` and child pages.
2. Add the project to `sidebar.items` in `astro.config.ts` using
   `autogenerate: { directory: "<project>" }`.
3. Run a production build and the Nimbus checks.

## Homepage changes

The homepage, bilingual `/en/` page, OrderKeeper legal pages, RSS, and
space scene are custom Astro routes under `src/pages/`, `src/components/`, and
`src/layouts/SiteBaseLayout.astro`. Nimbus uses its own `BaseLayout.astro` and
`DocsLayout.astro`; keep the two layouts separate so page styles stay isolated.

## Local checks

Run these before opening a pull request:

```sh
pnpm typecheck
pnpm test
pnpm build
pnpm check
pnpm lint:docs
```

`check` and `lint:docs` use the route truth written by `pnpm build`, so run the
build first on a fresh checkout.
