import { z } from "zod";

export const idSchema = z.coerce.number().int().positive();

export const pageParamSchema = z.coerce
  .number()
  .int()
  .min(1)
  .optional()
  .transform((v) => (v === 1 ? undefined : v));

export const limitParamSchema = z.coerce
  .number()
  .int()
  .min(1)
  .max(100)
  .optional()
  .transform((v) => (v === 1 ? undefined : v));

export const searchParamSchema = z
  .string()
  .trim()
  .max(25, "Search query is too long")
  .regex(/^[\p{L}\p{N}\p{M}\s\p{P}\p{S}]*$/u, "Invalid search query")
  .optional()
  .transform((v) => v || undefined);

export const listRequestParamsSchema = z.object({
  page: pageParamSchema,
  limit: limitParamSchema,
  search: searchParamSchema,
});

export function listResponseSchema<T extends z.ZodType>(itemSchema: T) {
  return z.object({
    page: z.number().int().min(1),
    limit: z.number().int().min(1),
    total: z.number().int().min(0),
    results: z.array(itemSchema),
  });
}
