import { defineCollection, z } from 'astro:content';

const projectsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['AI', 'Web Dev', 'Automation', 'Data Viz', 'VR', 'Gaming', 'DevOps', 'ML']),
    technologies: z.array(z.string()),
    github: z.string().url().optional(),
    demo: z.string().url().optional(),
    demoLabel: z.enum(['PLAY', 'WATCH']).default('PLAY'),
    sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    shelf: z.enum(['archive', 'research']).default('archive'),
    image: z.string().optional(),
    featured: z.boolean().default(false),
    accentColor: z.string().default('#6366f1'),
    order: z.number().default(0),
  }),
});

const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    excerpt: z.string().optional(),
  }),
});

export const collections = {
  projects: projectsCollection,
  blog: blogCollection,
};
