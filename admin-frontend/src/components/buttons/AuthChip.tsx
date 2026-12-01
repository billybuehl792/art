import React, { type ComponentProps } from "react";
import { Box, Tooltip } from "@mui/material";
import ChipLink from "../links/ChipLink";
import { AuthIcons } from "../../constants/auth";

interface AuthChipProps extends ComponentProps<typeof ChipLink> {
  authenticated: boolean;
}

const AuthChip: React.FC<AuthChipProps> = ({ authenticated, ...props }) => {
  /** Values */

  const label = authenticated ? "Authenticated" : "Login";

  return (
    <Tooltip title={label}>
      <Box component="span">
        <ChipLink
          label={label}
          to="/auth"
          size="small"
          variant="outlined"
          icon={authenticated ? <AuthIcons.LoggedIn /> : <AuthIcons.Login />}
          color={authenticated ? "success" : "default"}
          {...props}
        />
      </Box>
    </Tooltip>
  );
};

export default AuthChip;
