import { z } from 'astro/zod';
import { Image } from 'astro:assets';

export const imageSchema = z.string();