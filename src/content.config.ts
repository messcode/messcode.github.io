import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
const essays = defineCollection({
  loader: glob({ base: './src/content/essays', pattern: '**/*.md' }),
  schema: z.object({title:z.string(), description:z.string(), date:z.coerce.date(), lang:z.enum(['en','zh-CN']).default('en'), draft:z.boolean().default(false)})
});
export const collections = { essays };
