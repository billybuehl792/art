import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, Container } from "@mui/material";
import SettingsForm from "@/components/forms/SettingsForm";

export const Route = createFileRoute("/settings")({
  component: RouteComponent,
  staticData: { breadcrumb: { label: "settings" } },
});

function RouteComponent() {
  return (
    <Container variant="centered" sx={{ py: 2 }}>
      <Card>
        <CardHeader title="app settings" />
        <CardContent>
          <SettingsForm sx={{ px: 3, py: 1 }} />
        </CardContent>
      </Card>
    </Container>
  );
}
