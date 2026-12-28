import React, { useState } from "react";
import {
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Tooltip,
  type IconButtonProps,
} from "@mui/material";
import { type SvgIconComponent } from "@mui/icons-material";
import { OptionsIcons } from "@/constants/icons";
import type { MenuOption } from "@/types/basic";

export interface MenuOptionsIconButtonProps extends IconButtonProps {
  title?: string;
  options: MenuOption[];
  Icon?: SvgIconComponent;
}

const MenuOptionsIconButton: React.FC<MenuOptionsIconButtonProps> = ({
  title = "Options",
  options,
  Icon = OptionsIcons.Main,
  disabled,
  ...props
}) => {
  /** Values */

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const filteredOptions = options.filter(({ render }) => render !== false);

  /** Callbacks */

  const handleOnClick: IconButtonProps["onClick"] = (event) =>
    setAnchorEl(event.currentTarget);

  const handleOnClose = () => setAnchorEl(null);

  return (
    <>
      <Tooltip title={title}>
        <IconButton
          color="primary"
          disabled={disabled || !filteredOptions.length}
          {...props}
          onClick={handleOnClick}
        >
          <Icon />
        </IconButton>
      </Tooltip>

      <Menu anchorEl={anchorEl} open={!!anchorEl} onClose={handleOnClose}>
        {filteredOptions.map(
          ({ id, title, subtitle, color, Icon, onClick }) => (
            <MenuItem
              key={id}
              onClick={() => {
                onClick();
                handleOnClose();
              }}
              sx={{ "& .MuiSvgIcon-root": { mr: 1 } }}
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
          ),
        )}
      </Menu>
    </>
  );
};

export default MenuOptionsIconButton;
