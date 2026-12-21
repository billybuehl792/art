import { Box, styled, type BoxProps } from "@mui/material";

interface MainPanelProps extends BoxProps {
  navOpen?: boolean;
}

const MainPanel = styled(Box, {
  shouldForwardProp: (prop) => prop !== "navOpen",
})<MainPanelProps>(({ theme, navOpen }) => ({
  flex: 1,
  minHeight: 0,
  minWidth: 0,
  marginLeft: navOpen
    ? theme.layout.navPanel.width.open
    : theme.layout.navPanel.width.closed,
  paddingBottom: `${theme.layout.footer.height}px`,
  transition: theme.transitions.create("margin-left"),
  [theme.breakpoints.down("sm")]: {
    marginTop: `${theme.layout.appBar.height}px`,
    marginLeft: 0,
  },
}));

export default MainPanel;
