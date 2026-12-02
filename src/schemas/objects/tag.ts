import { z } from 'astro/zod';

export const tagSchema = z.object({
    label: z.string(),
});