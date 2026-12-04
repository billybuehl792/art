import React from "react";
import { IconButton, Tooltip, type IconButtonProps } from "@mui/material";
import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";

interface ExpandIconButtonProps extends Omit<IconButtonProps, "onToggle"> {
  open: boolean;
  onToggle: (open: boolean) => void;
}

const ExpandIconButton: React.FC<ExpandIconButtonProps> = ({
  open,
  onToggle,
  onClick,
  ...props
}) => {
  /** Values */

  const title = open ? "Collapse" : "Expand";

  /** Callbacks */

  const handleOnClick: IconButtonProps["onClick"] = (event) => {
    onToggle(!open);
    onClick?.(event);
  };

  return (
    <Tooltip title={title} placement="top">
      <IconButton
        aria-label={title}
        size="small"
        {...props}
        onClick={handleOnClick}
      >
        <ExpandMoreIcon
          sx={({ transitions }) => ({
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: `transform ${transitions.duration.standard}ms ${transitions.easing.easeInOut}`,
          })}
        />
      </IconButton>
    </Tooltip>
  );
};

export default ExpandIconButton;
