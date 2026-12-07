import { useState } from "react";
import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { useMediaQuery } from "@mui/material";
import Layout from "@/components/layout/Layout";
import AppBar from "@/components/layout/AppBar";
import Footer from "@/components/layout/Footer";
import Main from "@/components/layout/Main";
import NavPanel from "@/components/layout/NavPanel";

interface RouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RouteComponent,
});

function RouteComponent() {
  /** Values */

  const [navOpen, setNavOpen] = useState(false);

  const isXs = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  /** Callbacks */

  const handleNavOpenToggle = () => setNavOpen((prev) => !prev);

  return (
    <Layout navOpen={navOpen}>
      {isXs ? (
        <AppBar />
      ) : (
        <NavPanel open={navOpen} onOpen={handleNavOpenToggle} />
      )}
      <Main>
        <Outlet />
      </Main>
      <Footer />
      <TanStackRouterDevtools position="bottom-right" />
    </Layout>
  );
}
