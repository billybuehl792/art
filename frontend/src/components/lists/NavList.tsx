import React from "react";
import {
  Divider,
  List,
  ListItemIcon,
  ListItemText,
  Stack,
  type StackProps,
} from "@mui/material";
import ListItemButtonLink from "../links/ListItemButtonLink";
import { AppIcons } from "@/constants/icons";

interface NavListProps extends StackProps {
  onNavigate?: VoidFunction;
}

const navItems = [
  { label: "Home", to: "/", Icon: AppIcons.Home, divider: false },
  { label: "Art", to: "/art", Icon: AppIcons.Art, divider: false },
  { label: "Dev", to: "/dev", Icon: AppIcons.Dev, divider: false },
  { label: "Contact", to: "/contact", Icon: AppIcons.Contact, divider: false },
  {
    label: "Settings",
    to: "/settings",
    Icon: AppIcons.Settings,
    divider: true,
  },
] as const;

const NavList: React.FC<NavListProps> = ({ onNavigate, ...props }) => {
  return (
    <Stack divider={<Divider />} {...props}>
      <List disablePadding>
        {navItems.map(({ label, to, Icon, divider }) => (
          <ListItemButtonLink
            key={label}
            to={to}
            activeProps={{ "data-active": true, selected: true }}
            onClick={onNavigate}
            sx={(theme) => ({
              ...(divider && {
                borderTop: `1px solid ${theme.palette.divider}`,
              }),
            })}
          >
            <ListItemIcon children={<Icon />} />
            <ListItemText primary={label.toLowerCase()} />
          </ListItemButtonLink>
        ))}
      </List>
    </Stack>
  );
};

export default NavList;
