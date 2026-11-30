import React from "react";
import { useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Box, Chip, Skeleton, Tooltip, type ChipProps } from "@mui/material";
import { Check as CheckIcon, Login as LoginIcon } from "@mui/icons-material";
import { authQueries } from "@/queries/auth";

const AuthChip: React.FC<ChipProps> = (props) => {
  /** Values */

  const navigate = useNavigate();

  /** Queries */

  const meQuery = useQuery(authQueries.me.get());

  /** Mutations */

  const logoutMutation = useMutation(authQueries.logout.post());

  /** Callbacks */

  const handleNavigateAuth = () => navigate({ to: "/auth" });

  /** Data */

  const isLoading = meQuery.isPending;
  const isDisabled = meQuery.isPending || logoutMutation.isPending;
  const isAuthenticated = meQuery.isSuccess && meQuery.data.data.authenticated;

  return (
    <Tooltip title={isAuthenticated ? "Authenticated" : "Not Signed In"}>
      <Box component="span">
        <Chip
          variant="outlined"
          size="small"
          disabled={isDisabled}
          onClick={handleNavigateAuth}
          {...(isLoading
            ? { label: <Skeleton width={40} /> }
            : isAuthenticated
              ? {
                  label: "Logged In",
                  icon: <CheckIcon />,
                  color: "success",
                }
              : {
                  label: "Login",
                  icon: <LoginIcon />,
                })}
          {...props}
        />
      </Box>
    </Tooltip>
  );
};

export default AuthChip;
