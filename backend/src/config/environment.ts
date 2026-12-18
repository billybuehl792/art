import { z } from "zod";

const result = z
  .object({
    NODE_ENV: z
      .enum(["development", "production", "test"])
      .default("development"),

    BE_HOST: z.string().min(1),
    BE_PORT: z.coerce.number().int().positive(),

    ADMIN_BE_HOST: z.string().min(1),
    ADMIN_BE_PORT: z.coerce.number().int().positive(),
    ADMIN_BE_COOKIE_NAME: z.string().min(1),
    ADMIN_BE_COOKIE_SECURE: z.stringbool(),
    ADMIN_BE_SESSION_SECRET: z.string().min(1),
    ADMIN_BE_USERNAME: z.string().min(1),
    ADMIN_BE_PASSWORD: z.string().min(1),

    DB_HOST: z.string().min(1),
    DB_PORT: z.coerce.number().int().positive(),
    DB_NAME: z.string().min(1),
    DB_USER: z.string().min(1),
    DB_PASSWORD: z.string().min(1),

    ADMIN_FE_PORT: z.coerce.number().int().positive(),

    UPLOAD_DIR: z.string().min(1),
  })
  .refine(({ BE_PORT, ADMIN_BE_PORT }) => BE_PORT !== ADMIN_BE_PORT, {
    message: "Public and admin ports must be different",
    path: ["ADMIN_BE_PORT"],
  })
  .safeParse(process.env);

if (!result.success) {
  console.error("Invalid environment configuration:");
  console.error(z.prettifyError(result.error));

  process.exit(1);
}

export const env = result.data;
