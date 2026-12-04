import "@mui/material/styles";
import "@mui/material/Container";
import { createTheme } from "@mui/material/styles";
import { hexToRgba, toRgbaString } from "./utils/color";

const DEFAULT_WHITE = "#f0f0f0";
const DEFAULT_BLACK = "#141414";

declare module "@mui/material/Container" {
  interface ContainerOwnProps {
    variant?: "default" | "centered";
  }
}

declare module "@mui/material/styles" {
  interface Theme {
    layout: {
      appBarHeight: number;
      navPanelWidth: number;
      footerHeight: number;
      pageHeaderHeight: number;
    };
  }
  interface ThemeOptions {
    layout?: {
      appBarHeight: number;
      navPanelWidth?: number;
      footerHeight?: number;
      pageHeaderHeight?: number;
    };
  }
}

export const createAppTheme = createTheme({
  colorSchemes: {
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
  },
  layout: {
    appBarHeight: 60,
    navPanelWidth: 200,
    footerHeight: 32,
    pageHeaderHeight: 60,
  },
  typography: {
    fontFamily: "Raleway, sans-serif",
    subtitle1: { fontWeight: 600, fontSize: "1.5rem", lineHeight: 1.4 },
    subtitle2: { fontWeight: 500, fontSize: "0.8rem" },
    caption: { fontWeight: 400, fontSize: "0.75rem" },
    h1: { fontWeight: 700, fontSize: "1.5rem" },
    h2: { fontWeight: 600, fontSize: "1.25rem" },
    h3: { fontWeight: 600, fontSize: "1rem" },
    h4: { fontWeight: 600, fontSize: "0.85rem" },
    h5: { fontWeight: 500, fontSize: "0.75rem" },
    h6: { fontWeight: 500, fontSize: "0.7rem" },
  },
  shape: { borderRadius: 8 },
  zIndex: { appBar: 1100, drawer: 1200 },
  components: {
    MuiCssBaseline: {
      styleOverrides: (theme) => ({
        "*": {
          scrollbarWidth: "thin",
          scrollbarColor: `${theme.palette.primary.main} transparent`,
        },
        "*::-webkit-scrollbar": { width: "8px", height: "8px" },
        "*::-webkit-scrollbar-track": { background: "transparent" },
        "*::-webkit-scrollbar-thumb": {
          backgroundColor: theme.palette.divider,
          borderRadius: "8px",
          border: "2px solid transparent",
          backgroundClip: "content-box",
        },
        "*::-webkit-scrollbar-thumb:hover": {
          backgroundColor: theme.palette.text.secondary,
        },
      }),
    },
    MuiButton: {
      styleOverrides: { root: { textTransform: "none" } },
      defaultProps: { disableElevation: true },
    },
    MuiBreadcrumbs: {
      styleOverrides: {
        root: {
          flexGrow: 1,
          flexWrap: "nowrap",
          whiteSpace: "nowrap",
          overflow: "hidden",
          "& .MuiBreadcrumbs-ol": { flexWrap: "nowrap" },
        },
      },
    },
    MuiCard: { defaultProps: { variant: "outlined" } },
    MuiCardContent: {
      styleOverrides: {
        root: ({ theme }) => ({
          "&:last-child": { paddingBottom: theme.spacing(2) },
        }),
      },
    },
    MuiCardHeader: {
      styleOverrides: { title: ({ theme }) => ({ ...theme.typography.h3 }) },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          variants: [
            {
              props: { variant: "centered" },
              style: ({ theme: { breakpoints, layout } }) => ({
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: `calc(100vh - ${layout.footerHeight}px - ${layout.appBarHeight}px)`,
                [breakpoints.up("sm")]: {
                  minHeight: `calc(100vh - ${layout.footerHeight}px)`,
                },
              }),
            },
          ],
        },
      },
    },
    MuiDialogContent: {
      styleOverrides: {
        root: ({ theme }) => ({
          "&:first-of-type": { paddingTop: theme.spacing(2) },
        }),
      },
    },
    MuiLink: {
      defaultProps: { underline: "none" },
      styleOverrides: {
        root: ({ theme }) => ({
          ":hover": {
            color: toRgbaString(hexToRgba(theme.palette.text.primary, 0.4)),
          },
          ":active": {
            color: toRgbaString(hexToRgba(theme.palette.text.primary, 0.25)),
          },
        }),
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          "&[data-active='true']": {
            backgroundColor: theme.palette.action.selected,
            color: theme.palette.primary.main,
            "& .MuiListItemText-root": {
              "& .MuiTypography-root": { fontWeight: 600 },
            },
            "& .MuiListItemIcon-root": { color: theme.palette.primary.main },
          },
        }),
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: { "& .MuiSvgIcon-root": { fontSize: "inherit" } },
      },
    },
    MuiImageList: { styleOverrides: { root: () => ({ margin: 0 }) } },
    MuiImageListItemBar: {
      styleOverrides: {
        titleWrap: ({ theme }) => ({ color: theme.palette.text.primary }),
        title: ({ theme }) => ({ color: theme.palette.text.primary }),
        subtitle: ({ theme }) => ({ color: theme.palette.text.secondary }),
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
  },
});
