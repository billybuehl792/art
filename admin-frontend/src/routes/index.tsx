import { createFileRoute } from "@tanstack/react-router";
import {
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import CardActionAreaLink from "@/components/links/CardActionAreaLink";
import { ProjectIcons } from "@/constants/projects";
import { AuthIcons } from "@/constants/auth";
import { truncateText } from "@/utils/sx";

const items = [
  { label: "Authentication", to: "/auth", Icon: AuthIcons.Auth },
  { label: "Projects", to: "/projects", Icon: ProjectIcons.Project },
] as const;

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <Container>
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
