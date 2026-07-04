import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const services = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/services" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    type: z.enum(['buyer', 'supplier']),
    problemStatement: z.string(),
    bullets: z.array(z.string()),
    faq: z.array(z.object({
      question: z.string(),
      answer: z.string(),
    })).optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    author: z.object({
      name: z.string(),
      photo: z.string(),
      bio: z.string(),
      experienceUrl: z.string(),
    }),
    publishDate: z.coerce.date(),
    cluster: z.string(),
    isPillar: z.boolean().default(false),
    faq: z.array(z.object({
      question: z.string(),
      answer: z.string(),
    })).optional(),
  }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/caseStudies" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    client: z.string(),
    outcome: z.string(),
  }),
});

export const collections = {
  'services': services,
  'blog': blog,
  'caseStudies': caseStudies,
};
