import { createFileRoute, Outlet } from "@tanstack/react-router";
import AppBar from "@/components/layout/AppBar";
import Main from "@/components/layout/Main";

export const Route = createFileRoute("/_app")({
  component: RouteComponent,
});

function RouteComponent() {
  /** Values */

  const context = Route.useRouteContext();

  const authenticated = context.authenticated;

  return (
    <>
      <AppBar authenticated={authenticated} />
      <Main>
        <Outlet />
      </Main>
    </>
  );
}
