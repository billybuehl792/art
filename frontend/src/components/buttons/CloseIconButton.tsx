import React from "react";
import { IconButton, Tooltip, type IconButtonProps } from "@mui/material";
import { ControlIcons } from "@/constants/icons";

const CloseIconButton: React.FC<IconButtonProps> = (props) => {
  return (
    <Tooltip title="Close">
      <IconButton aria-label="close" color="primary" {...props}>
        <ControlIcons.Close />
      </IconButton>
    </Tooltip>
  );
};

export default CloseIconButton;
