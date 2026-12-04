import React from "react";
import { IconButton, Tooltip, type IconButtonProps } from "@mui/material";
import { Close as CloseIcon } from "@mui/icons-material";

const CloseIconButton: React.FC<IconButtonProps> = (props) => {
  return (
    <Tooltip title="Close">
      <IconButton aria-label="close" color="primary" {...props}>
        <CloseIcon />
      </IconButton>
    </Tooltip>
  );
};

export default CloseIconButton;
