type Status = "success" | "error" | "warning" | "info" | "pending" | "skipped";

const STATUS_ICONS: Record<Status, string> = {
  success: "✓",
  error: "✗",
  warning: "⚠",
  info: "ℹ",
  pending: "…",
  skipped: "↷",
};

const STATUS_COLORS: Record<Status, string> = {
  success: "\x1b[32m",
  error: "\x1b[31m",
  warning: "\x1b[33m",
  info: "\x1b[36m",
  pending: "\x1b[34m",
  skipped: "\x1b[90m",
};

export const colorOutput = (
  value: string | number | null | undefined,
  status: Status,
) => {
  const formatted = String(value ?? "");
  return STATUS_COLORS[status] + formatted + "\x1b[0m";
};

export const statusOutput = (
  value: string | number | null | undefined,
  status: Status,
) => {
  const formatted = STATUS_ICONS[status] + " " + String(value ?? "");
  return colorOutput(formatted, status);
};

export const treeOutput = (items: string[], indent = 2) => {
  return items
    .map((item, index) => {
      const spacer = index === items.length - 1 ? "└─" : "├─";
      return `${" ".repeat(indent)}${spacer} ${item}`;
    })
    .join("\n");
};
