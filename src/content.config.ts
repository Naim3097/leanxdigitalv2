// The Insights articles: one Markdown file each in src/content/insights/. The file name is the address
// (/insights/<file name>/). The checks here run on every build, so an article with a title too long for Google, a
// missing source date or a service that doesn't exist stops the build instead of going live.
// How to write one: CONTENT-GUIDE.md, "To add an article".
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topics } from './data/topics';

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Write dates as 2026-12-18, in quotes');

const insights = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/insights' }),
  schema: z.object({
    /** The page's H1. */
    title: z.string().min(20).max(90),
    /** The title in Google's results. The company's name is added when it fits in 65 characters. */
    seoTitle: z.string().min(25).max(65),
    /** The description in Google's results. */
    description: z.string().min(110).max(165),
    /** One or two sentences under the H1: what the reader gets. */
    lede: z.string().min(60).max(260),
    /** The question answered straight away, in 40 to 75 words: what Google and AI tools quote. */
    answer: z.string().min(150).max(560),
    /** Which group it belongs to (data/topics.ts). */
    topic: z.enum(Object.keys(topics) as [keyof typeof topics, ...(keyof typeof topics)[]]),
    /** The service pages it supports, by slug, the main one first. It links to them, and they link back. */
    services: z.array(z.string()).min(1),
    /** Its photo, by name in data/visuals.ts. */
    photo: z.string(),
    /** What the WhatsApp message and the questions' heading call it, e.g. "SEO prices in Malaysia". */
    subject: z.string().max(60),
    published: day,
    /** Change only when the words really change. */
    updated: day,
    /** A person's slug from data/services.ts, only once that person has read the article and agreed to sign it.
     * Without one, the company signs it. */
    author: z.string().optional(),
    /** True keeps it in previews only. */
    draft: z.boolean().default(false),
    /** The article that leads the Insights page. One at a time; without one, the newest leads. */
    featured: z.boolean().default(false),
    faqs: z.array(z.tuple([z.string(), z.string()])).min(2).max(6),
    /** Where the figures and rules come from, with the day each was read. */
    sources: z.array(z.object({ title: z.string(), url: z.url(), checked: day })).default([]),
  }),
});

export const collections = { insights };
