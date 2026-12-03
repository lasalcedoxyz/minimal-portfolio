import { z } from "astro/zod";
import { tagSchema } from "../objects";

export const sectionSchema = z.object({
  title: z.string().min(1),
  slug: z.string(),
  tags: z.array(tagSchema).optional(),
  updatedAt: z.coerce.date().optional(),
  createdAt: z.coerce.date(),
});
