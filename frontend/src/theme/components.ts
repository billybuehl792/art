import "@mui/material/Container";
import "@mui/material/IconButton";
import { type Components, type CssVarsTheme, type Theme } from "@mui/material";
import { hexToRgba, toRgbaString } from "@/utils/color";
import { truncateText } from "@/utils/sx";

declare module "@mui/material/Container" {
  interface ContainerOwnProps {
    variant?: "default" | "centered";
  }
}

declare module "@mui/material/IconButton" {
  interface IconButtonOwnProps {
    variant?: "filled";
  }
  interface IconButtonPropsVariantOverrides {
    filled: true;
  }
}

const components: Components<
  Omit<Theme, "components" | "palette"> & CssVarsTheme
> = {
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
  MuiCardHeader: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderBottom: `1px solid ${theme.palette.divider}`,
      }),
      content: { overflow: "hidden" },
      title: { ...truncateText() },
      subheader: { fontSize: "0.8rem", ...truncateText() },
      action: { alignSelf: "center" },
    },
  },
  MuiCardContent: {
    styleOverrides: {
      root: ({ theme }) => ({
        "&:last-child": { paddingBottom: theme.spacing(2) },
      }),
    },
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
              minHeight: `calc(100vh - ${layout.footer.height}px - ${layout.appBar.height}px)`,
              [breakpoints.up("sm")]: {
                minHeight: `calc(100vh - ${layout.footer.height}px)`,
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
        "& .MuiListItemIcon-root svg": {
          transition: theme.transitions.create("transform"),
        },
        "&:hover .MuiListItemIcon-root svg": { transform: "scale(1.15)" },
        "&[data-active='true']": {
          backgroundColor: theme.palette.action.selected,
          color: theme.palette.primary.main,
          "& .MuiListItemText-root .MuiTypography-root": { fontWeight: 600 },
          "& .MuiListItemIcon-root": { color: theme.palette.primary.main },
        },
      }),
    },
  },
  MuiListItemIcon: { styleOverrides: { root: { minWidth: 40 } } },
  MuiIconButton: {
    styleOverrides: { root: { "& .MuiSvgIcon-root": { fontSize: "inherit" } } },
    variants: [
      {
        props: { variant: "filled" },
        style: ({ theme }) => ({
          backgroundColor: theme.palette.background.paper,
          color: theme.palette.text.primary,
          border: `1px solid ${theme.palette.divider}`,
          "&:hover": { backgroundColor: theme.palette.grey[300] },
          ...theme.applyStyles("dark", {
            "&:hover": { backgroundColor: theme.palette.grey[800] },
          }),

          "&.Mui-disabled": {
            backgroundColor: theme.palette.action.disabledBackground,
            color: theme.palette.action.disabled,
          },
        }),
      },
    ],
  },
  MuiImageList: { styleOverrides: { root: { margin: 0 } } },
  MuiImageListItemBar: {
    styleOverrides: {
      titleWrap: ({ theme }) => ({ color: theme.palette.text.primary }),
      title: ({ theme }) => ({ color: theme.palette.text.primary }),
      subtitle: ({ theme }) => ({ color: theme.palette.text.secondary }),
    },
  },
  MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
};

export default components;
