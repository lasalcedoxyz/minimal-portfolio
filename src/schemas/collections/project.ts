import { z } from 'astro/zod';
import { 
    linkSchema,
    mediaSchema,
    tagSchema, 
} from '../objects/index';

const resultSchema = z.object({
    label: z.string(),
    value: z.string(),
    description: z.string().optional(),
});

const projectMedia = z.object({
    thumbnail: z.string().optional(),
    gallery: z.array(mediaSchema).default([]).optional(),
})

const metaDataSchema = z.object({
    type: z.enum([
        'client',
        'product',
        'personal',
    ]).default('client'),
    status: z.enum([
        'concept',
        'in-progress',
        'completed',
        'archived'
    ]).default('completed'),
    client: z.string().min(1).optional(),
    year: z.coerce.number().int().optional(),
    industry: z.string().optional(),
    role: z.string().optional(),
    services: z.array(z.string()).default([]),
    private: z.boolean().default(false),
});

const caseStudySchema = z.object({
    overview: z.string().optional(),
    challenge: z.string().optional(),
    objectives: z.array(z.string()).default([]),
    strategy: z.string().optional(),
    approach: z.string().optional(),
    metrics: z.array(z.string()).default([]),
    solution: z.string().optional(),
    results: z.array(resultSchema).default([]),
    media: projectMedia.optional(),
});

export const projectSchema = z.object({
    title: z.string().min(20).optional(),
    description: z.string().max(200).optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    meta: metaDataSchema,
    links: z.array(linkSchema).optional(),
    caseStudy: caseStudySchema.optional(),
    tags: z.array(tagSchema).default([]),
    updatedAt: z.coerce.date().optional(),
    createdAt: z.coerce.date(),
});