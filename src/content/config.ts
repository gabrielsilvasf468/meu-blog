import { defineCollection, z } from 'astro:content';

const postSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  pubDate: z.coerce.date(),
  draft: z.boolean().default(false),
  // Giscus - preencha após configurar em giscus.app
  giscusRepo: z.string().optional(),
  giscusRepoId: z.string().optional(),
  giscusCategory: z.string().optional(),
  giscusCategoryId: z.string().optional(),
});

export const collections = {
  artigos: defineCollection({ type: 'content', schema: postSchema }),
  lifestyle: defineCollection({ type: 'content', schema: postSchema }),
};
