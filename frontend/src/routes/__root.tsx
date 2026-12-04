import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { useMediaQuery } from "@mui/material";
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

  const isXs = useMediaQuery((theme) => theme.breakpoints.down("sm"));

  return (
    <>
      {isXs ? <AppBar /> : <NavPanel />}
      <Main>
        <Outlet />
      </Main>
      <Footer />
      <TanStackRouterDevtools position="bottom-right" />
    </>
  );
}
