import "@mui/material/styles";
import { createTheme } from "@mui/material/styles";
import components from "./components";
import typography from "./typography";
import colorSchemes from "./colorSchemes";

declare module "@mui/material/styles" {
  interface Theme {
    layout: {
      appBar: { height: number };
      dialog: { header: { height: number } };
      navPanel: { width: { open: number; closed: number } };
      footer: { height: number };
      pageHeader: { height: number };
    };
  }
  interface ThemeOptions {
    layout?: {
      appBar: { height: number };
      dialog: { header: { height: number } };
      navPanel: { width: { open: number; closed: number } };
      footer: { height: number };
      pageHeader: { height: number };
    };
  }
}

export const createAppTheme = createTheme({
  colorSchemes,
  typography,
  components,
  shape: { borderRadius: 8 },
  zIndex: { appBar: 1100, drawer: 1200 },
  layout: {
    appBar: { height: 60 },
    dialog: { header: { height: 80 } },
    navPanel: { width: { open: 200, closed: 56 } },
    footer: { height: 32 },
    pageHeader: { height: 60 },
  },
});
