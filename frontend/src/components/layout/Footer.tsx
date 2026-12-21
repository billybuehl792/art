import React from "react";
import { styled, Box, Typography, type BoxProps } from "@mui/material";
import { APP_TITLE } from "../../constants/app";
import { truncateText } from "../../utils/sx";

interface FooterProps extends BoxProps {
  navOpen?: boolean;
}

const StyledBox = styled(Box, {
  shouldForwardProp: (prop) => prop !== "navOpen",
})<FooterProps>(({ theme, navOpen }) => ({
  ...theme.layout.footer,
  position: "fixed",
  display: "flex",
  bottom: 0,
  left: navOpen
    ? theme.layout.navPanel.width.open
    : theme.layout.navPanel.width.closed,
  right: 0,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: theme.palette.background.paper,
  borderTop: `1px solid ${theme.palette.divider}`,
  transition: theme.transitions.create("left"),
  zIndex: theme.zIndex.appBar,
  [theme.breakpoints.down("sm")]: {
    left: 0,
  },
}));

const Footer: React.FC<FooterProps> = (props) => {
  /** Values */

  const currentYear = new Date().getFullYear();
  const label = `© ${currentYear} ${APP_TITLE}`;

  return (
    <StyledBox component="footer" {...props}>
      <Typography variant="caption" children={label} sx={truncateText()} />
    </StyledBox>
  );
};

export default Footer;
