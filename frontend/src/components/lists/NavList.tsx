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
import { ICONS } from "@/constants/icons";

interface NavListProps extends StackProps {
  onNavigate?: VoidFunction;
}

const items = [
  { label: "Home", to: "/", Icon: ICONS.Home, divider: false },
  { label: "Art", to: "/art", Icon: ICONS.Art, divider: false },
  { label: "Dev", to: "/dev", Icon: ICONS.Dev, divider: false },
  { label: "Contact", to: "/contact", Icon: ICONS.Contact, divider: false },
  { label: "Settings", to: "/settings", Icon: ICONS.Settings, divider: true },
] as const;

const NavList: React.FC<NavListProps> = ({ onNavigate, ...props }) => {
  return (
    <Stack divider={<Divider />} {...props}>
      <List disablePadding>
        {items.map(({ label, to, Icon, divider }) => (
          <ListItemButtonLink
            key={label}
            to={to}
            activeProps={{ "data-active": true }}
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
