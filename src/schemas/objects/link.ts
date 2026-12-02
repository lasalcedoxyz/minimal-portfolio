import { z } from 'astro/zod';

export const linkSchema = z.object({
    label: z.string(),
    url: z.url(),
    icon: z.string().optional(),
});