import React from "react";
import { Container, Stack, type ContainerProps } from "@mui/material";
import StatusCard from "../cards/StatusCard";

const LoadingScreen: React.FC<ContainerProps> = ({ ...props }) => {
  return (
    <Container {...props}>
      <Stack sx={{ py: 2 }}>
        <StatusCard status="loading" />
      </Stack>
    </Container>
  );
};

export default LoadingScreen;
