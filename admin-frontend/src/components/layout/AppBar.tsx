import React, { useState } from "react";
import { styled } from "@mui/material/styles";
import {
  Container,
  Stack,
  useMediaQuery,
  type StackProps,
} from "@mui/material";
import NavDrawer from "../modals/NavDrawer";
import Link from "../links/Link";
import AuthChip from "../buttons/AuthChip";
import MenuIconButton from "../buttons/MenuIconButton";
import { truncateText } from "@/utils/sx";
import { APP_TITLE } from "@/constants/basic";

const StyledStack = styled(Stack)(({ theme }) => ({
  position: "fixed",
  display: "flex",
  top: 0,
  left: 0,
  right: 0,
  height: theme.layout.appBarHeight,
  alignItems: "center",
  backgroundColor: theme.palette.background.paper,
  borderBottom: `1px solid ${theme.palette.divider}`,
  zIndex: theme.zIndex.appBar,

  "& .MuiContainer-root": {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
}));

interface AppBarProps extends StackProps {
  authenticated: boolean;
}

const AppBar: React.FC<AppBarProps> = ({ authenticated, ...props }) => {
  /** Values */

  const [menuOpen, setMenuOpen] = useState(false);
  const isXs = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  /** Callbacks */

  const handleToggleMenuOpen = () => setMenuOpen((open) => !open);

  return (
    <>
      <StyledStack component="header" direction="row" {...props}>
        <Container>
          <Link variant="h1" to="/" sx={truncateText}>
            {APP_TITLE}
          </Link>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <AuthChip authenticated={authenticated} />
            <MenuIconButton open={menuOpen} onClick={handleToggleMenuOpen} />
          </Stack>
        </Container>
      </StyledStack>
      <NavDrawer
        open={menuOpen}
        anchor={isXs ? "bottom" : "right"}
        onClose={handleToggleMenuOpen}
      />
    </>
  );
};

export default AppBar;
