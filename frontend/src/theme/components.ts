import "@mui/material/Container";
import "@mui/material/IconButton";
import {
  type Components,
  type CssVarsTheme,
  type Theme,
  typographyClasses,
  listItemButtonClasses,
  iconButtonClasses,
} from "@mui/material";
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
      "*::-webkit-scrollbar": {
        width: theme.spacing(1),
        height: theme.spacing(1),
      },
      "*::-webkit-scrollbar-track": { background: "transparent" },
      "*::-webkit-scrollbar-thumb": {
        backgroundColor: theme.palette.divider,
        border: `${theme.spacing(0.25)}px solid transparent`,
        borderRadius: theme.spacing(1),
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
        ol: { flexWrap: "nowrap" },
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
              display: "flex",
              alignItems: "safe center",
              justifyContent: "safe center",
              width: "100%",
              minHeight: `calc(100dvh - ${layout.footer.height}px)`,
              [breakpoints.down("sm")]: {
                minHeight: `calc(100dvh - ${layout.appBar.height + layout.footer.height}px)`,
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
        "@media (hover: hover)": {
          ":hover": {
            color: toRgbaString(hexToRgba(theme.palette.text.primary, 0.4)),
          },
          ":active": {
            color: toRgbaString(hexToRgba(theme.palette.text.primary, 0.25)),
          },
        },
      }),
    },
  },
  MuiListItemButton: {
    styleOverrides: {
      root: ({ theme: { transitions, typography, palette } }) => ({
        svg: { transition: transitions.create("transform") },
        // 'selected' override doesn't work for some reason
        [`&.${listItemButtonClasses.selected}`]: {
          svg: { color: palette.text.primary, transform: "scale(1.15)" },
          [`& .${typographyClasses.root}`]: {
            fontWeight: typography.fontWeightBold,
          },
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
          "@media (hover: hover)": {
            "&:hover": { backgroundColor: theme.palette.grey[300] },
            ...theme.applyStyles("dark", {
              "&:hover": { backgroundColor: theme.palette.grey[800] },
            }),
          },
          [`&.${iconButtonClasses.disabled}`]: {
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
      subtitle: ({ theme }) => ({
        color: theme.palette.text.secondary,
        fontSize: "0.8rem",
        lineHeight: 1.2,
      }),
    },
  },
  MuiInputBase: {
    styleOverrides: {
      input: {
        "::-webkit-search-decoration": { display: "none" },
        "::-webkit-search-cancel-button": {
          display: "none",
          WebkitAppearance: "none",
        },
      },
    },
  },
  MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
};

export default components;
