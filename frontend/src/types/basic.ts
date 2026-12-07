import type { FC } from "react";
import type { SvgIconProps } from "@mui/material";
import type { z } from "zod";
import type {
  idSchema,
  listRequestParamsSchema,
  listResponseSchema,
} from "@/schemas/basic";

/** Basic */

type MenuItemColor =
  | "inherit"
  | "primary"
  | "secondary"
  | "error"
  | "warning"
  | "info"
  | "success";

export interface MenuOption {
  id: string;
  render?: boolean;
  title: string;
  subtitle?: string;
  color?: MenuItemColor;
  Icon: FC<SvgIconProps>;
  onClick: VoidFunction;
}

export interface Breadcrumb {
  label: string;
  Icon?: FC<SvgIconProps>;
}

export type Id = z.infer<typeof idSchema>;

export type ListRequestParams = z.infer<typeof listRequestParamsSchema>;

export type ListResponse<T extends z.ZodType> = z.infer<
  ReturnType<typeof listResponseSchema<T>>
>;
