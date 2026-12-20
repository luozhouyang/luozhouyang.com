import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { apiCollection, docsCollection } from '@cloudflare/nimbus-docs/content';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const orderkeeper = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/orderkeeper' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().default(0),
  }),
});

export const collections = {
  blog,
  orderkeeper,
  api: defineCollection(apiCollection()),
  docs: defineCollection(
    docsCollection({
      schemaFields: {
        // Nimbus docs are agent-friendly by default. Set `audience: human`
        // to flag a page that's written primarily for human readers.
        audience: z.literal('human').optional(),
        /** Blog-style metadata carried by the luozhouyang's log pages. */
        date: z.coerce.date().optional(),
        tags: z.array(z.string()).optional(),
        translatedFrom: z.enum(['en', 'zh']).optional(),
      },
    }),
  ),
};
