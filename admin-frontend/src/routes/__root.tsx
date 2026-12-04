import {
  createRootRouteWithContext,
  Outlet,
  useMatches,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import type { QueryClient } from "@tanstack/react-query";
import { Box, Breadcrumbs } from "@mui/material";
import { Menu as MenuIcon } from "@mui/icons-material";
import Link from "@/components/links/Link";
import ButtonLink from "@/components/links/ButtonLink";
import AuthChip from "@/components/buttons/AuthChip";
import AppBar from "@/components/layout/AppBar";
import { APP_TITLE, BasicIcons } from "@/constants/basic";
import { AuthIcons } from "@/constants/auth";
import { ProjectIcons } from "@/constants/projects";
import { authQueries } from "@/queries/auth";
import { truncateText } from "@/utils/sx";
import type { MenuOption } from "@/types/basic";

interface RouterContext {
  queryClient: QueryClient;
  authenticated: boolean;
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RouteComponent,
  beforeLoad: ({ context: { queryClient } }) =>
    queryClient.query(authQueries.me.get()),
  loader: () => ({ crumb: { label: "Home", Icon: BasicIcons.Home } }),
});

function RouteComponent() {
  /** Values */

  const context = Route.useRouteContext();
  const navigate = Route.useNavigate();
  const matches = useMatches();

  const authenticated = context.authenticated;
  const breadcrumbs = matches.filter((m) => !!m.loaderData?.crumb);

  /** Callbacks */

  const renderBreadcrumbs = () =>
    breadcrumbs.map((match) => {
      if (!match.loaderData?.crumb) return;
      const crumb = match.loaderData.crumb;
      return (
        <ButtonLink
          key={match.id}
          variant="text"
          size="small"
          color="primary"
          children={crumb.label}
          startIcon={crumb.Icon ? <crumb.Icon /> : undefined}
          to={match.pathname}
          params={match.params}
          activeOptions={{ exact: true, includeSearch: false }}
          activeProps={{
            color: "inherit",
            onClick: (event) => event.preventDefault(),
          }}
        />
      );
    });

  /** Options */

  const navOptions: MenuOption[] = [
    {
      id: "home",
      title: "Home",
      Icon: BasicIcons.Home,
      onClick: () => navigate({ to: "/" }),
    },
    {
      id: "projects",
      title: "Projects",
      Icon: ProjectIcons.Project,
      onClick: () => navigate({ to: "/projects" }),
    },
    {
      id: "auth",
      title: "Auth",
      Icon: AuthIcons.Auth,
      onClick: () => navigate({ to: "/auth" }),
    },
  ];

  return (
    <>
      <AppBar
        title={
          <Link variant="h1" to="/" children={APP_TITLE} sx={truncateText} />
        }
        options={navOptions}
        endContent={<AuthChip authenticated={authenticated} to="/auth" />}
        bottomContent={
          <Breadcrumbs sx={{ ol: { px: { xs: 1, sm: 2 } } }}>
            {renderBreadcrumbs()}
          </Breadcrumbs>
        }
        slotProps={{ options: { Icon: MenuIcon } }}
      />
      <Box
        component="main"
        sx={({ layout }) => ({
          position: "relative",
          top: layout.appBarHeight,
        })}
      >
        <Outlet />
      </Box>
      <TanStackRouterDevtools position="bottom-right" />
    </>
  );
}
