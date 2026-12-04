import React from "react";
import { type NotFoundRouteProps } from "@tanstack/react-router";
import { Container, Stack } from "@mui/material";
import StatusCard from "@/components/cards/StatusCard";
import BackButton from "../buttons/BackButton";

const NotFoundScreen: React.FC<NotFoundRouteProps> = () => {
  return (
    <Container variant="centered">
      <Stack sx={{ py: 2 }}>
        <StatusCard
          status="error"
          title="404 Not Found"
          message="Sorry, the page you're looking for doesn't exist or may have been moved."
          action={<BackButton />}
        />
      </Stack>
    </Container>
  );
};

export default NotFoundScreen;
