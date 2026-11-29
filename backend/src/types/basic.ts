import { z } from "zod";
import {
  serverOptionsSchema,
  idSchema,
  listRequestParamsSchema,
  listResponseSchema,
  filenameSchema,
} from "../schemas/basic";

/** Server */

export type ServerOptions = z.infer<typeof serverOptionsSchema>;

/** Data */

export type Id = z.infer<typeof idSchema>;

export type Filename = z.infer<typeof filenameSchema>;

/** Lists */

export type ListRequestParams = z.infer<typeof listRequestParamsSchema>;

export type ListResponse<T extends z.ZodType> = z.infer<
  ReturnType<typeof listResponseSchema<T>>
>;
