import { defineCollection } from "astro:content";
import { glob, file } from "astro/loaders";
import { z } from "astro/zod";
import {
  pageSchema,
  postSchema,
  projectSchema,
  componentSchema,
  sectionSchema,
} from "./schemas/collections";

const page = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/data/pages",
  }),
  schema: pageSchema,
});

const post = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/data/posts",
  }),
  schema: postSchema,
});

const project = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/data/projects",
  }),
  schema: projectSchema,
});

const component = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/data/components",
  }),
  schema: componentSchema,
});

const section = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/data/sections",
  }),
  schema: sectionSchema,
});

export const collections = {
  page,
  post,
  project,
  component,
  section,
};

