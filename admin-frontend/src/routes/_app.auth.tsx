import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useSnackbar } from "notistack";
import {
  Breadcrumbs,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import { Check as CheckIcon, Logout as LogoutIcon } from "@mui/icons-material";
import useConfirm from "@/hooks/useConfirm";
import PageHeader from "@/components/layout/PageHeader";
import Link from "@/components/links/Link";
import LoginForm, { type LoginFormProps } from "@/components/forms/LoginForm";
import { authQueries } from "@/queries/auth";

export const Route = createFileRoute("/_app/auth")({
  component: RouteComponent,
  loader: async ({ context }) => {
    const res = await context.queryClient.query(authQueries.me.get());
    return res.data;
  },
});

function RouteComponent() {
  /** Values */

  const router = useRouter();
  const loaderData = Route.useLoaderData();
  const snackbar = useSnackbar();
  const confirm = useConfirm();

  const isAuthenticated = loaderData.authenticated;

  /** Mutations */

  const loginMutation = useMutation(authQueries.login.post());
  const logoutMutation = useMutation(authQueries.logout.post());

  /** Callbacks */

  const handleLogin: LoginFormProps["onSubmit"] = async (data) => {
    await loginMutation.mutateAsync(data, {
      onSuccess: async () => {
        snackbar.enqueueSnackbar("Logged in!");
        await router.invalidate();
      },
      onError: (error) => {
        if (isAxiosError(error) && error.response?.status === 401) return;
        snackbar.enqueueSnackbar({
          message: "Failed to login",
          variant: "error",
        });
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
            message: "Failed to logout",
            variant: "error",
          }),
      });
  };

  return (
    <Container>
      <PageHeader
        title={
          <Breadcrumbs>
            <Link to="/" children="Home" />
            <Typography children="Authentication" />
          </Breadcrumbs>
        }
      />
      <Stack sx={{ my: 2 }}>
        {isAuthenticated ? (
          <Card>
            <CardHeader
              avatar={<CheckIcon color="success" />}
              title="Authenticated"
              subheader="You can create, update, and delete data now."
            />
            <CardActions>
              <Button
                variant="outlined"
                startIcon={<LogoutIcon />}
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
