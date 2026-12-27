import type { ColorSystemOptions } from "@mui/material";

const DEFAULT_WHITE = "#f0f0f0";
const DEFAULT_BLACK = "#141414";

const colorSchemes: Record<"light" | "dark", ColorSystemOptions> = {
  light: {
    palette: {
      common: { white: DEFAULT_WHITE, black: DEFAULT_BLACK },
      primary: {
        main: DEFAULT_BLACK,
        dark: "#000",
        contrastText: DEFAULT_WHITE,
      },
      background: { default: DEFAULT_WHITE, paper: DEFAULT_WHITE },
      text: { primary: DEFAULT_BLACK, secondary: "#666666" },
    },
  },
  dark: {
    palette: {
      common: { white: DEFAULT_WHITE, black: DEFAULT_BLACK },
      primary: {
        main: DEFAULT_WHITE,
        dark: "#FFF",
        contrastText: DEFAULT_BLACK,
      },
      background: { default: DEFAULT_BLACK, paper: DEFAULT_BLACK },
      text: { primary: DEFAULT_WHITE, secondary: "#BBBBBB" },
    },
  },
};

export default colorSchemes;
