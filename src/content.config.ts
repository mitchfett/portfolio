import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const PILLARS = ['find', 'qualify', 'activate', 'measure'] as const;

/** One Markdown file per project. The home page, pillar filter, index and coverage grid are all built from these. */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    kicker: z.string(),                       // one line under the title: what it is
    problem: z.string(),                      // the business problem, one or two sentences
    metric: z.object({ value: z.string(), label: z.string() }),   // the one number on the card
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).max(6).default([]),
    pillars: z.array(z.enum(PILLARS)).min(1),
    tools: z.array(z.string()).min(1),
    tier: z.enum(['flagship', 'build', 'note']),
    order: z.number(),                        // position within its tier
    year: z.number(),
    parent: z.string().optional(),            // a build that is part of a flagship
    repo: z.url().optional(),
    live: z.url().optional(),
    loom: z.url().optional(),                 // walkthrough video, shown at the top of the case study
    diagram: z.string().optional(),           // component name or /img path
  }),
});

export const collections = { projects };
