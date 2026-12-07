import React from "react";
import { Avatar, Stack, type StackProps } from "@mui/material";
import { styled } from "@mui/material/styles";
import logoImage from "../../assets/logo.png";
import Link from "../links/Link";
import IconButtonLink from "../links/IconButtonLink";
import ExpandIconButton from "../buttons/ExpandIconButton";
import NavList from "../lists/NavList";
import SocialList from "../lists/SocialList";
import SocialListIconButton from "../buttons/SocialListIconButton";
import { APP_TITLE } from "@/constants/app";
import { truncateText } from "@/utils/sx";

interface NavPanelProps extends StackProps {
  open?: boolean;
  onOpen?: (open: boolean) => void;
}

const classes = {
  container: "nav-panel-container",
  expand: "nav-panel-expand-icon-button",
  header: "nav-panel-header",
  footer: "nav-panel-footer",
  content: "nav-panel-content",
};

const StyledStack = styled(Stack, {
  shouldForwardProp: (prop) => prop !== "open",
})<NavPanelProps>(({ theme, open }) => ({
  position: "fixed",
  top: 0,
  left: 0,
  bottom: 0,
  width: open
    ? theme.layout.navPanel.width.open
    : theme.layout.navPanel.width.closed,
  alignItems: "center",
  color: theme.palette.text.primary,
  backgroundColor: theme.palette.background.paper,
  zIndex: theme.zIndex.appBar,
  borderRight: `1px solid ${theme.palette.divider}`,
  transition: theme.transitions.create(["width", "transform"], {
    duration: theme.transitions.duration.standard,
  }),

  [`& .${classes.expand}`]: {
    position: "absolute",
    right: -22,
    top: theme.layout.appBar.height - 24,
    zIndex: theme.zIndex.appBar,
  },

  [`& .${classes.container}`]: {
    position: "relative",
    width: "100%",
    height: "100%",
    overflow: "hidden",
    [`& .${classes.header}`]: {
      ...theme.layout.appBar,
      alignItems: "center",
      justifyContent: "center",
      borderBottom: `1px solid ${theme.palette.divider}`,
    },
    [`& .${classes.content}`]: {
      flexGrow: 1,
      overflowX: "hidden",
      overflowY: "auto",
    },
    [`& .${classes.footer}`]: {
      flexDirection: "row",
      padding: theme.spacing(2, 1),
      flexShrink: 0,
      borderTop: `1px solid ${theme.palette.divider}`,
    },
  },
}));

const NavPanel: React.FC<NavPanelProps> = ({ open, onOpen, ...props }) => {
  return (
    <StyledStack open={open} {...props}>
      {!!onOpen && (
        <ExpandIconButton
          className={classes.expand}
          open={!!open}
          variant="filled"
          orientation="left"
          size="medium"
          onChange={onOpen}
        />
      )}

      <Stack className={classes.container}>
        <Stack className={classes.header}>
          {open ? (
            <Link variant="h1" to="/" sx={truncateText}>
              {APP_TITLE}
            </Link>
          ) : (
            <IconButtonLink
              to="/"
              size="small"
              children={
                <Avatar
                  src={logoImage}
                  alt="Profile"
                  sx={{ width: 32, height: 32 }}
                />
              }
            />
          )}
        </Stack>

        <Stack className={classes.content}>
          <NavList condensed={!open} condenseTimeout={100} />
        </Stack>

        <Stack className={classes.footer}>
          {open ? <SocialList /> : <SocialListIconButton />}
        </Stack>
      </Stack>
    </StyledStack>
  );
};

export default NavPanel;
