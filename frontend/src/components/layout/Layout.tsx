import { Box, type BoxProps } from "@mui/material";
import { styled } from "@mui/material/styles";

interface LayoutProps extends BoxProps {
  navOpen: boolean;
}

const Layout = styled(Box, {
  shouldForwardProp: (prop) => prop !== "navOpen",
})<LayoutProps>(({ theme, navOpen }) => ({
  "--nav-panel-width": "0px",
  [theme.breakpoints.up("sm")]: {
    "--nav-panel-width": `${navOpen ? theme.layout.navPanel.width.open : theme.layout.navPanel.width.closed}px`,
  },
}));

export default Layout;
