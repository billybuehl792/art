import { createFileRoute } from "@tanstack/react-router";
import { Container, Divider, Stack, Tooltip, Typography } from "@mui/material";
import ProfileImage from "../components/images/ProfileImage";
import IconButtonLink from "@/components/links/IconButtonLink";
import { AUTHOR_DETAILS } from "@/constants/app";
import { AppIcons } from "@/constants/icons";
import { truncateText } from "@/utils/sx";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  /** Values */

  const links = [
    { label: "Art", to: "/art", Icon: AppIcons.Art },
    { label: "Dev", to: "/dev", Icon: AppIcons.Dev },
    { label: "Contact", to: "/contact", Icon: AppIcons.Contact },
  ] as const;

  return (
    <Container variant="centered">
      <Stack spacing={1} sx={{ p: 2, overflow: "hidden" }}>
        <Stack direction="row" sx={{ justifyContent: "center" }}>
          <ProfileImage sx={{ maxWidth: { xs: 150, sm: 200 } }} />
        </Stack>
        <Divider />
        <Stack spacing={1}>
          <Stack sx={{ textAlign: "center" }}>
            <Typography variant="h1" sx={truncateText()}>
              {AUTHOR_DETAILS.name}
            </Typography>
            <Typography variant="h2" sx={truncateText()}>
              {AUTHOR_DETAILS.title}
            </Typography>
          </Stack>
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            {links.map(({ label, to, Icon }) => (
              <Tooltip key={label} title={label}>
                <IconButtonLink to={to} children={<Icon />} size="small" />
              </Tooltip>
            ))}
          </Stack>
        </Stack>
      </Stack>
    </Container>
  );
}
