import React from "react";
import { Container, Stack, type ContainerProps } from "@mui/material";
import StatusCard, { type StatusCardProps } from "../cards/StatusCard";

interface LoadingScreenProps extends ContainerProps {
  slotProps?: { card?: Partial<StatusCardProps> };
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({
  slotProps,
  ...props
}) => {
  return (
    <Container variant="centered" {...props}>
      <Stack sx={{ py: 2 }}>
        <StatusCard status="loading" {...slotProps?.card} />
      </Stack>
    </Container>
  );
};

export default LoadingScreen;
