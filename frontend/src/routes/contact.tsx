import { createFileRoute } from "@tanstack/react-router";
import { Container, Typography } from "@mui/material";
import ContactCard from "@/components/cards/ContactCard";
import { visuallyHidden } from "@mui/utils";

export const Route = createFileRoute("/contact")({
  component: RouteComponent,
  staticData: { breadcrumb: { label: "contact" } },
});

function RouteComponent() {
  return (
    <Container variant="centered">
      <Typography variant="h1" children="Contact" sx={visuallyHidden} />
      <ContactCard sx={{ my: 2, minWidth: 0 }} />
    </Container>
  );
}
