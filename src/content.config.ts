import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every collection keeps its files in `en/` and `uk/`. A file and its
// translation share a name.
const markdown = (name: string) => glob({ base: `./src/content/${name}`, pattern: '{en,uk}/*.md' });

const yearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use the form "2026-01"');

/** Texts of single pages: bio, contact note, experience intro, education. */
const pages = defineCollection({
  loader: markdown('pages'),
  schema: z.strictObject({
    title: z.string().optional(),
    tagline: z.string().optional(),
    /** For search results. The home page uses its tagline. */
    description: z.string().optional(),
  }),
});

/** Every job, written for recruiters. The body lists the duties. */
const experience = defineCollection({
  loader: markdown('experience'),
  schema: z.strictObject({
    company: z.string(),
    role: z.string(),
    start: yearMonth,
    /** Left out for current jobs. */
    end: yearMonth.optional(),
    /** Location and contract type. */
    details: z.string().optional(),
    summary: z.string().optional(),
    stack: z.string(),
    /** Done alongside a main job. */
    concurrent: z.boolean().default(false),
  }),
});

/**
 * Jobs shown on the home page, written for business owners. Role, company and
 * dates come from the `experience` file with the same name.
 */
const highlights = defineCollection({
  loader: markdown('highlights'),
  schema: z.strictObject({ summary: z.string() }),
});

/** Posts may exist in one language only. */
const blog = defineCollection({
  loader: markdown('blog'),
  schema: z.strictObject({
    title: z.string(),
    date: z.date(),
    summary: z.string(),
  }),
});

export const collections = { pages, experience, highlights, blog };
