import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { writeupLoader } from "./utils/writeupLoader";


const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.md', }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    tags: z.array(z.string()).default([]),
    lang: z.enum(['en', 'it']).default('en'),
  }),
});

const writeups = defineCollection({
  loader: writeupLoader(),
  schema: ({ image }) => z.object({
    images: z.record(z.string(), image()),
    name: z.string(),
    starting_date: z.date(),
    modified: z.date(),
    machine_link: z.string().optional().nullable(),
    difficulty: z.string().optional().nullable().transform(v => v ?? "easy"),
    tags: z.array(z.string()).nullable().transform(v => v ?? []),
    private: z.boolean().default(false),
    created: z.date(),
    lang: z.enum(['en', 'it']).default('en'),
  }),
});

const blog = defineCollection({
  loader: glob({
    base: "./src/content/blog",
    pattern: "**/*.md",
    generateId: ({ data }) => `${data.locale}/${data.slug}`,
  }),
  schema: z.object({
    locale: z.enum(["en", "it"]),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    category: z.string(),
    featured: z.boolean().default(false),
    references: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
  }),
});

export const collections = { notes, writeups, blog };
