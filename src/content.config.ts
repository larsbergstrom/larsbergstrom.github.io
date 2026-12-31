import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    description: z.string().optional(),
    categories: z.array(z.string()).default([]),
    // Preserves legacy Jekyll permalinks so existing inbound links never 404.
    legacySlug: z.string().optional(),
  }),
});

export const collections = { posts };
