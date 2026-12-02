import { z } from 'astro/zod';

export const seoSchema = z.object({
    title: z.string().min(20).optional(),
    description: z.string().max(200).optional(),
    canonicalUrl: z.url().optional(),
    noIndex: z.boolean().default(false),
    ogImage: z.string().optional(),
    keywords: z.array(z.string()).default([]),
});