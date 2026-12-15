import type { SxProps, Theme } from "@mui/material/styles";

export const truncateText = (lines = 1) =>
  lines === 1
    ? ({
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        overflow: "hidden",
      } as const)
    : ({
        display: "-webkit-box",
        WebkitBoxOrient: "vertical",
        WebkitLineClamp: lines,
        overflow: "hidden",
      } as const);

export const sxArray = (
  ...sx: Array<SxProps<Theme> | undefined | false | null>
): SxProps<Theme> => {
  if (!sx) return [];
  return sx.flatMap((value) => {
    if (!value) return [];
    return Array.isArray(value) ? value : [value];
  });
};
