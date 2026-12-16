import React from "react";
import { IconButton, Tooltip, type IconButtonProps } from "@mui/material";
import { ControlIcons } from "@/constants/icons";

interface MenuButtonProps extends IconButtonProps {
  open?: boolean;
  title?: string;
}

const MenuIconButton: React.FC<MenuButtonProps> = ({
  open,
  title = "Menu",
  ...props
}) => {
  return (
    <Tooltip title={title}>
      <IconButton aria-label={title} color="primary" {...props}>
        {open ? <ControlIcons.MenuOpen /> : <ControlIcons.Menu />}
      </IconButton>
    </Tooltip>
  );
};

export default MenuIconButton;
