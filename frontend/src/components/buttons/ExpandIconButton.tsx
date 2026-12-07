import React from "react";
import { IconButton, Tooltip, type IconButtonProps } from "@mui/material";
import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";

interface ExpandIconButtonProps extends Omit<IconButtonProps, "onChange"> {
  open: boolean;
  orientation?: "vertical" | "left" | "right";
  onChange: (open: boolean) => void;
}

const ExpandIconButton: React.FC<ExpandIconButtonProps> = ({
  open,
  orientation = "vertical",
  onChange,
  onClick,
  ...props
}) => {
  /** Values */

  const title = open ? "Collapse" : "Expand";
  const addRotation =
    orientation === "left" ? -90 : orientation === "right" ? 90 : 0;
  const rotation = (open ? 180 : 0) + addRotation;

  /** Callbacks */

  const handleOnClick: IconButtonProps["onClick"] = (event) => {
    onChange(!open);
    onClick?.(event);
  };

  return (
    <Tooltip title={title} placement="right">
      <IconButton
        aria-label={title}
        size="small"
        {...props}
        onClick={handleOnClick}
      >
        <ExpandMoreIcon
          sx={({ transitions }) => ({
            transform: `rotate(${rotation}deg)`,
            transition: `transform ${transitions.duration.standard}ms ${transitions.easing.easeInOut}`,
          })}
        />
      </IconButton>
    </Tooltip>
  );
};

export default ExpandIconButton;
