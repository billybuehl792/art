import React from "react";
import { styled } from "@mui/material/styles";
import { Box, Typography, type BoxProps } from "@mui/material";
import { APP_TITLE } from "../../constants/app";
import { truncateText } from "../../utils/sx";

const classes = { container: "footer-container" };

const StyledBox = styled(Box)(({ theme }) => ({
  position: "fixed",
  display: "flex",
  bottom: 0,
  left: "var(--nav-panel-width)",
  right: 0,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: theme.palette.background.paper,
  borderTop: `1px solid ${theme.palette.divider}`,
  zIndex: theme.zIndex.appBar,
  transition: theme.transitions.create("left"),
  ...theme.layout.footer,

  [`& .${classes.container}`]: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
}));

const Footer: React.FC<BoxProps> = (props) => {
  /** Values */

  const currentYear = new Date().getFullYear();
  const label = `© ${currentYear} ${APP_TITLE}`;

  return (
    <StyledBox component="footer" {...props}>
      <Box className={classes.container}>
        <Typography variant="caption" sx={truncateText()}>
          {label}
        </Typography>
      </Box>
    </StyledBox>
  );
};

export default Footer;
