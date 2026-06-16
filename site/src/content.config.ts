import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    primaryKeyword: z.string(),
    secondaryKeywords: z.array(z.string()).default([]),
    persona: z.string(),
    heroImage: z.string().optional(),
    excerpt: z.string(),
    draft: z.boolean().default(false)
  })
});

export const collections = { blog };
