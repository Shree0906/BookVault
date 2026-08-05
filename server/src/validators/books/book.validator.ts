import { z } from "zod";

export const bookSchema = z.object({
  title: z.string().trim().min(1),
  author: z.string().trim().min(1),
  publisher: z.string().trim().min(1),
  publishedYear: z.number().int().min(1000),
  pages: z.number().positive(),
  description: z.string(),
  coverImageUrl: z.string().url().or(z.literal("")),
  rating: z.number().min(0).max(5).nullable(),
  tags: z.array(z.string()),
  status: z.enum([
    "Want to Read",
    "Reading",
    "Completed",
  ]),
});