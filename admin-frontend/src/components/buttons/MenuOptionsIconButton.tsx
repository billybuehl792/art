import React, { useState } from "react";
import {
  Box,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Tooltip,
  useTheme,
  type IconButtonProps,
} from "@mui/material";
import { MoreVert as MoreVertIcon } from "@mui/icons-material";
import type { MenuOption } from "@/types/basic";

interface MenuOptionsIconButtonProps extends IconButtonProps {
  title?: string;
  options: MenuOption[];
}

const MenuOptionsIconButton: React.FC<MenuOptionsIconButtonProps> = ({
  options,
  title = "Options",
  onClick,
  ...props
}) => {
  /** Values */

  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = !!anchorEl;

  /** Callbacks */

  const handleOnClick: IconButtonProps["onClick"] = (event) => {
    onClick?.(event);
    setAnchorEl(event.currentTarget);
  };

  const handleOnClose = (callback?: VoidFunction) => {
    setAnchorEl(null);
    if (callback)
      setTimeout(() => callback?.(), theme.transitions.duration.leavingScreen);
  };

  return (
    <>
      <Tooltip title={title}>
        <Box component="span">
          <IconButton aria-label={title} {...props} onClick={handleOnClick}>
            <MoreVertIcon />
          </IconButton>
        </Box>
      </Tooltip>
      <Menu
        anchorEl={anchorEl}
        open={open}
        aria-expanded={open}
        aria-haspopup="true"
        onClose={() => handleOnClose()}
      >
        {options
          .filter(({ render }) => render != false)
          .map(({ id, title, subtitle, color, disabled, Icon, onClick }) => (
            <MenuItem
              key={id}
              disabled={disabled}
              onClick={() => handleOnClose(onClick)}
            >
              {!!Icon && (
                <ListItemIcon>
                  <Icon color={color} />
                </ListItemIcon>
              )}
              <ListItemText
                primary={title}
                secondary={subtitle}
                sx={{ color: `${color}.main` }}
              />
            </MenuItem>
          ))}
      </Menu>
    </>
  );
};

export default MenuOptionsIconButton;
