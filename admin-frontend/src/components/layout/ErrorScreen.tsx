import type React from "react";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { Button, Container, Stack } from "@mui/material";
import StatusCard from "../cards/StatusCard";

const ErrorScreen: React.FC<ErrorComponentProps> = ({ error, reset }) => {
  /** Values */

  const errorMessage = error instanceof Error ? error.message : undefined;

  return (
    <Container>
      <Stack sx={{ py: 2 }}>
        <StatusCard
          status="error"
          title="Something went wrong"
          message={errorMessage}
          action={
            <Button variant="contained" children="Try again" onClick={reset} />
          }
        />
      </Stack>
    </Container>
  );
};

export default ErrorScreen;
