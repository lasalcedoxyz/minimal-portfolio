import { z } from "astro/zod";
import { tagSchema } from "../objects";

export const sectionSchema = z.object({
  title: z.string(),
  slug: z.string(),
  tags: z.array(tagSchema).optional(),
  updatedAt: z.coerce.date().optional(),
  createdAt: z.coerce.date(),
});
