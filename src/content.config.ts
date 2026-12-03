import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { 
    pageSchema, 
    postSchema, 
    projectSchema 
} from './schemas/collections';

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

const post = defineCollection({
    loader: glob({
        pattern: "**/*.{md.mdx}",
        base: "./src/data/posts",
    }),
    schema: z.object({
        title: z.string(),
        slug: z.string(),
        updatedAt: z.coerce.date().optional(),
        createdAt: z.coerce.date(),
    })
});

const project = defineCollection({
    loader: glob({
        pattern: "**/*.{md.mdx}",
        base: "./src/data/projects",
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
    post,
    project,
}