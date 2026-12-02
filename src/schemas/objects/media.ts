import { z } from 'astro/zod';
import { Image } from 'astro:assets';

export const mediaSchema = z.object({
    title: z.string().min(1),
    type: z.enum([
        'image',
        'video',
    ]).default('image'),
    altTitle: z.string().min(1).optional(),
    altDescription: z.string().max(200).optional(),
});