import { useState } from "react";
import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { useMediaQuery } from "@mui/material";
import AppBar from "@/components/layout/AppBar";
import Footer from "@/components/layout/Footer";
import NavPanel from "@/components/layout/NavPanel";
import MainPanel from "@/components/layout/MainPanel";

interface RouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RouteComponent,
});

function RouteComponent() {
  /** Values */

  const [navOpen, setNavOpen] = useState(true);
  const isLg = useMediaQuery((theme) => theme.breakpoints.up("sm"));

  /** Callbacks */

  const handleNavOpenToggle = () => setNavOpen((prev) => !prev);

  return (
    <>
      {isLg ? (
        <NavPanel open={navOpen} onOpen={handleNavOpenToggle} />
      ) : (
        <AppBar />
      )}
      <MainPanel component="main" navOpen={navOpen}>
        <Outlet />
      </MainPanel>
      <Footer navOpen={navOpen} />
      <TanStackRouterDevtools position="bottom-right" />
    </>
  );
}
