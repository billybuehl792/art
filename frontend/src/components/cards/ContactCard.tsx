import React, { useState } from "react";
import {
  Card,
  CardContent,
  Collapse,
  Divider,
  Link,
  Stack,
  Typography,
  type CardProps,
  type LinkProps,
} from "@mui/material";
import { OpenInNew as OpenInNewIcon } from "@mui/icons-material";
import SocialList from "../lists/SocialList";
import { AUTHOR_DETAILS } from "@/constants/app";
import { sxArray, truncateText } from "@/utils/sx";
import ExpandIconButton from "../buttons/ExpandIconButton";

const ContactCard: React.FC<CardProps> = (props) => {
  /** Values */

  const [emailOpen, setEmailOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const items = [
    {
      label: AUTHOR_DETAILS.email.label,
      open: emailOpen,
      Icon: AUTHOR_DETAILS.email.Icon,
      onOpenToggle: setEmailOpen,
      value: (
        <ContactCardLink
          children={AUTHOR_DETAILS.email.value}
          href={`mailto:${AUTHOR_DETAILS.email}`}
        />
      ),
    },
    {
      label: AUTHOR_DETAILS.resume.label,
      open: resumeOpen,
      Icon: AUTHOR_DETAILS.resume.Icon,
      onOpenToggle: setResumeOpen,
      value: (
        <Stack sx={{ alignItems: "flex-start" }}>
          {Object.values(AUTHOR_DETAILS.resume.items).map(({ label, href }) => (
            <ContactCardLink key={label} href={href} children={label} />
          ))}
        </Stack>
      ),
    },
  ];

  return (
    <Card {...props}>
      <CardContent>
        <Stack spacing={2} divider={<Divider />} sx={{ px: 3, py: 1 }}>
          <Stack spacing={0.5} sx={{ overflow: "hidden" }}>
            <Typography variant="h2" sx={truncateText}>
              Here is my contact info
            </Typography>
            <Typography variant="caption">
              reach out if you like my art and stuff
            </Typography>
          </Stack>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            divider={
              <Divider
                orientation="vertical"
                flexItem
                sx={{ display: { xs: "none", sm: "block" } }}
              />
            }
          >
            <Stack spacing={1} sx={{ flex: 1, minWidth: 200 }}>
              {items.map(({ label, open, Icon, value, onOpenToggle }) => (
                <Stack key={label}>
                  <Stack direction="row" sx={{ alignItems: "center" }}>
                    <Icon fontSize="small" sx={{ mr: 1.5 }} />
                    <Typography variant="h3" sx={{ mr: 1 }}>
                      {label}
                    </Typography>
                    <ExpandIconButton
                      open={open}
                      size="small"
                      onChange={onOpenToggle}
                    />
                  </Stack>
                  <Collapse in={open} mountOnEnter unmountOnExit>
                    <Stack sx={{ pl: 4, pt: 0.5 }}>{value}</Stack>
                  </Collapse>
                </Stack>
              ))}
            </Stack>

            <SocialList
              direction={{ xs: "row", sm: "column" }}
              slotProps={{ iconButton: { size: "small" } }}
              sx={{ justifyContent: { xs: "space-around", sm: "flex-start" } }}
            />
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

const ContactCardLink: React.FC<LinkProps> = ({ children, ...props }) => {
  return (
    <Link
      variant="caption"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
      sx={sxArray(
        truncateText,
        { display: "inline-flex", alignItems: "center", gap: 0.5 },
        props?.sx,
      )}
    >
      {children}
      <OpenInNewIcon fontSize="inherit" />
    </Link>
  );
};
export default ContactCard;
