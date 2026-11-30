import { createFileRoute } from "@tanstack/react-router";
import {
  Breadcrumbs,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import PageHeader from "@/components/layout/PageHeader";
import CardActionAreaLink from "@/components/links/CardActionAreaLink";
import { ProjectIcon } from "@/constants/projects";
import { AuthIcon } from "@/constants/auth";
import { truncateText } from "@/utils/sx";

export const Route = createFileRoute("/_app/")({
  component: RouteComponent,
});

function RouteComponent() {
  /** Values */

  const items = [
    { label: "Authentication", to: "/auth", Icon: AuthIcon },
    { label: "Projects", to: "/projects", Icon: ProjectIcon },
  ] as const;

  return (
    <Container>
      <PageHeader
        title={
          <Breadcrumbs>
            <Typography>Home</Typography>
          </Breadcrumbs>
        }
      />
      <Grid container spacing={2} sx={{ my: 2 }}>
        {items.map((item) => (
          <Grid key={item.label} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card>
              <CardActionAreaLink to={item.to}>
                <CardContent>
                  <Stack
                    direction="row"
                    spacing={2}
                    sx={{ alignItems: "center" }}
                  >
                    <item.Icon fontSize="large" />
                    <Typography variant="h2" sx={truncateText}>
                      {item.label}
                    </Typography>
                  </Stack>
                </CardContent>
              </CardActionAreaLink>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
