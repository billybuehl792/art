import {
  createFileRoute,
  stripSearchParams,
  useRouter,
} from "@tanstack/react-router";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useSnackbar } from "notistack";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Container,
  Stack,
} from "@mui/material";
import useConfirm from "@/hooks/useConfirm";
import LoginForm, { type LoginFormProps } from "@/components/forms/LoginForm";
import { authQueries } from "@/queries/auth";
import { AuthIcons } from "@/constants/auth";

const validateSearch = z.object({ redirect: z.string().optional() });

export const Route = createFileRoute("/auth")({
  component: RouteComponent,
  validateSearch,
  search: { middlewares: [stripSearchParams(validateSearch.parse({}))] },
  loader: () => ({ crumb: { label: "Auth", Icon: AuthIcons.Auth } }),
});

function RouteComponent() {
  /** Values */

  const { authenticated } = Route.useRouteContext();
  const { redirect } = Route.useSearch();
  const router = useRouter();
  const navigate = Route.useNavigate();
  const snackbar = useSnackbar();
  const confirm = useConfirm();

  /** Mutations */

  const loginMutation = useMutation(authQueries.login.post());
  const logoutMutation = useMutation(authQueries.logout.post());

  /** Callbacks */

  const handleLogin: LoginFormProps["onSubmit"] = async (body) => {
    await loginMutation.mutateAsync(body, {
      onSuccess: async (res) => {
        if (!res.authenticated) throw new Error("Authentication failed");
        snackbar.enqueueSnackbar("Authenticated!");
        await router.invalidate();
        if (redirect) await navigate({ to: redirect });
      },
      onError: (error) => {
        if (isAxiosError(error) && error.response?.status === 401) return;
        snackbar.enqueueSnackbar({ message: error.message, variant: "error" });
      },
    });
  };

  const handleLogout = async () => {
    const confirmed = await confirm({
      title: "Logout?",
      description: "Are you sure you want to logout?",
      confirmButton: { children: "Logout", color: "error" },
      cancelButton: { color: "primary" },
    });

    if (confirmed)
      await logoutMutation.mutateAsync(undefined, {
        onSuccess: async () => {
          snackbar.enqueueSnackbar("Logged out");
          await router.invalidate();
        },
        onError: () =>
          snackbar.enqueueSnackbar({
            message: "Logout failed",
            variant: "error",
          }),
      });
  };

  return (
    <Container>
      <Stack sx={{ my: 2 }}>
        {authenticated ? (
          <Card>
            <CardHeader
              avatar={<AuthIcons.LoggedIn color="success" />}
              title="Authenticated"
              subheader="You can create, update, and delete data now."
            />
            <CardActions>
              <Button
                variant="outlined"
                startIcon={<AuthIcons.Logout />}
                loading={logoutMutation.isPending}
                onClick={handleLogout}
              >
                Logout
              </Button>
            </CardActions>
          </Card>
        ) : (
          <Card>
            <CardHeader title="Login" />
            <CardContent>
              <LoginForm onSubmit={handleLogin} />
            </CardContent>
          </Card>
        )}
      </Stack>
    </Container>
  );
}
