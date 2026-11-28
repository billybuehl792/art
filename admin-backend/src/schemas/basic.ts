import path from "path";
import { z } from "zod";

/** Environment */

export const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]),

  ADMIN_BE_HOST: z.string().min(1),
  ADMIN_BE_PORT: z.coerce.number().int().positive(),

  UPLOAD_DIR: z.string().min(1),

  DB_HOST: z.string().min(1),
  DB_PORT: z.coerce.number().int().positive(),
  DB_NAME: z.string().min(1),
  DB_USER: z.string().min(1),
  DB_PASSWORD: z.string().min(1),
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
