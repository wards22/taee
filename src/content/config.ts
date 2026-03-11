import { defineCollection, z } from 'astro:content';

const board = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    role: z.string(),
    organization: z.string().optional(),
    photo: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { board };
