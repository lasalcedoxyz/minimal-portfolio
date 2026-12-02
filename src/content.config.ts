import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const page = defineCollection({
    loader: glob({
        pattern: "**/*.{md.mdx}",
        base: "./src/data/pages",
    }),
    schema: z.object({
        title: z.string(),
        slug: z.string(),
        updatedAt: z.coerce.date().optional(),
        createdAt: z.coerce.date(),
    })
});

export const collections = {
    page,
}