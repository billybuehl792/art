import React, { type ReactNode } from "react";
import {
  Card,
  CardContent,
  CircularProgress,
  Divider,
  Stack,
  Typography,
  type CardProps,
} from "@mui/material";
import { StateIcons } from "@/constants/icons";

type Status = "loading" | "empty" | "error";

export interface StatusCardProps extends CardProps {
  status: Status;
  title?: string;
  message?: string;
  action?: ReactNode;
}

const StatusCard: React.FC<StatusCardProps> = ({
  status,
  title,
  message,
  action,
  ...props
}) => {
  /** Values */

  const content = {
    loading: {
      icon: <CircularProgress />,
      title: title ?? "loading...",
      message,
    },
    empty: {
      icon: <StateIcons.Empty fontSize="large" />,
      title: title ?? "nothing to show here",
      message,
    },
    error: {
      icon: <StateIcons.Error fontSize="large" />,
      title: title ?? "something went wrong",
      message,
    },
  }[status];

  return (
    <Card {...props}>
      <CardContent>
        <Stack spacing={2} divider={<Divider />} sx={{ px: 6, py: 4 }}>
          <Stack spacing={1} sx={{ alignItems: "center" }}>
            {content.icon}
            <Typography
              variant="h1"
              sx={({ typography }) => ({
                ...typography.h3,
                textAlign: "center",
              })}
            >
              {content.title}
            </Typography>
            {!!content.message && (
              <Typography
                variant="h2"
                color="text.secondary"
                sx={({ typography }) => ({
                  ...typography.subtitle2,
                  textAlign: "center",
                })}
              >
                {content.message}
              </Typography>
            )}
          </Stack>
          {!!action && (
            <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
              {action}
            </Stack>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
};

export default StatusCard;
