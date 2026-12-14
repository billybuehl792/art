import React, { useState } from "react";
import { useMatches } from "@tanstack/react-router";
import { styled } from "@mui/material/styles";
import {
  Breadcrumbs,
  Container,
  Stack,
  Typography,
  type StackProps,
} from "@mui/material";
import NavDrawer from "../modals/NavDrawer";
import MenuIconButton from "../buttons/MenuIconButton";
import Link from "../links/Link";
import { APP_TITLE } from "@/constants/app";

const StyledStack = styled(Stack)(({ theme }) => ({
  ...theme.layout.appBar,
  position: "fixed",
  display: "flex",
  top: 0,
  left: 0,
  right: 0,
  alignItems: "center",
  backgroundColor: theme.palette.background.paper,
  borderBottom: `1px solid ${theme.palette.divider}`,
  zIndex: theme.zIndex.appBar,
}));

const AppBar: React.FC<StackProps> = (props) => {
  /** Values */

  const [menuOpen, setMenuOpen] = useState(false);

  const matches = useMatches();
  const breadcrumbs = matches.filter((match) => !!match.staticData.breadcrumb);

  /** Callbacks */

  const handleToggleMenuOpen = () => setMenuOpen((open) => !open);

  const renderBreadcrumbs = () =>
    breadcrumbs.map((match) => {
      const crumb = match.staticData.breadcrumb;
      if (!crumb) return;

      return (
        <Typography key={match.id} children={crumb.label} color="inherit" />
      );
    });

  return (
    <>
      <StyledStack direction="row" {...props}>
        <Container>
          <Stack
            direction="row"
            sx={{ alignItems: "center", justifyContent: "space-between" }}
          >
            <Breadcrumbs>
              <Link
                to="/"
                variant="h1"
                children={APP_TITLE}
                sx={{ lineHeight: 1 }}
              />
              {renderBreadcrumbs()}
            </Breadcrumbs>
            <MenuIconButton open={menuOpen} onClick={handleToggleMenuOpen} />
          </Stack>
        </Container>
      </StyledStack>

      <NavDrawer open={menuOpen} onClose={handleToggleMenuOpen} />
    </>
  );
};

export default AppBar;
