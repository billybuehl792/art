import React, { type ComponentType } from "react";
import { Box, IconButton, Tooltip, type IconButtonProps } from "@mui/material";

export interface SocialIconButtonProps extends IconButtonProps<"a"> {
  label: string;
  Icon: ComponentType;
}

const SocialIconButton: React.FC<SocialIconButtonProps> = ({
  label,
  Icon,
  ...props
}) => {
  return (
    <Tooltip title={label}>
      <Box component="span">
        <IconButton
          component="a"
          target="_blank"
          rel="noopener noreferrer"
          color="primary"
          aria-label={label}
          {...props}
        >
          <Icon />
        </IconButton>
      </Box>
    </Tooltip>
  );
};

export default SocialIconButton;
