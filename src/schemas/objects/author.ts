import { z } from 'astro/zod';

export const authorSchema = z.object({
    name: z.string(),
    avatar: z.url().optional(),
    email: z.email().optional(),
});