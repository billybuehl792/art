import { Box, styled, type BoxProps, type Breakpoint } from "@mui/material";

interface PageActionsProps extends BoxProps {
  maxWidth?: Breakpoint | false;
}

const PageActions = styled(Box, {
  shouldForwardProp: (prop) => prop !== "maxWidth",
})<PageActionsProps>(({ theme, maxWidth }) => ({
  position: "fixed",
  display: "flex",
  alignItems: "end",
  flexDirection: "column",
  gap: theme.spacing(1),
  top: theme.spacing(2),
  right: maxWidth
    ? `max(16px, calc((100vw - ${theme.breakpoints.values[maxWidth]}px) / 2))`
    : theme.spacing(2),
  zIndex: theme.zIndex.appBar,
  [theme.breakpoints.down("sm")]: {
    top: theme.layout.appBar.height + 12,
  },
}));

export default PageActions;
