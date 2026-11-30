import { createFileRoute } from "@tanstack/react-router";
import {
  Breadcrumbs,
  Card,
  CardContent,
  Container,
  Typography,
} from "@mui/material";
import PageHeader from "@/components/layout/PageHeader";
import Link from "@/components/links/Link";
import LoginForm, { type LoginFormProps } from "@/components/forms/LoginForm";
import { authQueries } from "@/queries/auth";
import { useMutation } from "@tanstack/react-query";
import { useSnackbar } from "notistack";

export const Route = createFileRoute("/_app/login")({
  component: RouteComponent,
});

function RouteComponent() {
  /** Values */

  const navigate = Route.useNavigate();
  const snackbar = useSnackbar();

  /** Mutations */

  const loginMutation = useMutation(authQueries.auth.login.post());

  /** Callbacks */

  const handleLogin: LoginFormProps["onSubmit"] = async (data) => {
    await loginMutation.mutateAsync(data, {
      onSuccess: () => {
        snackbar.enqueueSnackbar("Logged in!");
        navigate({ to: "/" });
      },
      onError: () =>
        snackbar.enqueueSnackbar({
          message: "Failed to login",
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
            <Typography children="Login" />
          </Breadcrumbs>
        }
      />
      <Card sx={{ my: 2 }}>
        <CardContent>
          <LoginForm onSubmit={handleLogin} />
        </CardContent>
      </Card>
    </Container>
  );
}
