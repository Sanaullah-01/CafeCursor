import { z } from "zod";

export const commentCreateBodySchema = z.object({
  content: z.string().min(1, "Content is required").max(8000),
  authorName: z.string().min(1).max(120).optional(),
  authorEmail: z.string().email().optional(),
});

export const commentModerationBodySchema = z.object({
  approved: z.boolean(),
});
