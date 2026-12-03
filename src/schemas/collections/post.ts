import { z } from 'astro/zod';
import { 
    tagSchema,
    authorSchema,
    seoSchema 
} from '../objects/index';

export const postSchema = z.object({
    title: z.string().min(20),
    slug: z.string(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    author: authorSchema.optional(),
    seo: seoSchema.optional(),
    tags: z.array(tagSchema).optional(),
    updatedAt: z.coerce.date().optional(),
    createdAt: z.coerce.date(),
});