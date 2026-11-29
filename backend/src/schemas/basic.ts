import path from "path";
import { z } from "zod";

/** Server */

export const serverOptionsSchema = z.object({
  mode: z.enum(["all", "public", "admin"]).default("all"),
});

/** Data */

export const idSchema = z.coerce.number().int().positive();

export const filenameSchema = z
  .string()
  .min(1)
  .refine((filename) => filename === path.basename(filename), {
    message: "Invalid filename",
  });

/** Lists */

export const listRequestParamsSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export function listResponseSchema<T extends z.ZodType>(itemSchema: T) {
  return z.object({
    page: z.number().int().min(1),
    limit: z.number().int().min(1),
    total: z.number().int().min(0),
    results: z.array(itemSchema),
  });
}
