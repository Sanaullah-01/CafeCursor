import { z } from "zod";

export const postFormSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().optional(),
  excerpt: z.string().optional(),
  content: z.string().min(1, "Content is required"),
  coverImage: z
  .string()
  .optional()
  .refine(
    (val) => !val || val.trim() === "" || /^https?:\/\/.+/i.test(val),
    "Must be a valid http(s) URL"
  ),
  categoryId: z.string().optional(),
  tags: z.string().optional(),
  featured: z.boolean(),
  published: z.boolean(),
});

export type PostFormValues = z.infer<typeof postFormSchema>;

export const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email"),
});
