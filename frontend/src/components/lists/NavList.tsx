import React from "react";
import {
  Collapse,
  Divider,
  List,
  ListItemIcon,
  ListItemText,
  Stack,
  Tooltip,
  type StackProps,
} from "@mui/material";
import ListItemButtonLink from "../links/ListItemButtonLink";
import { ICONS } from "@/constants/icons";

interface NavListProps extends StackProps {
  condensed?: boolean;
  condenseTimeout?: number;
  onNavigate?: VoidFunction;
}

const items = [
  { label: "Home", to: "/", Icon: ICONS.Home, divider: false },
  { label: "Art", to: "/art", Icon: ICONS.Art, divider: false },
  { label: "Dev", to: "/dev", Icon: ICONS.Dev, divider: false },
  { label: "Contact", to: "/contact", Icon: ICONS.Contact, divider: false },
  { label: "Settings", to: "/settings", Icon: ICONS.Settings, divider: true },
] as const;

const NavList: React.FC<NavListProps> = ({
  condensed,
  condenseTimeout,
  onNavigate,
  ...props
}) => {
  return (
    <Stack divider={<Divider />} {...props}>
      <List disablePadding>
        {items.map(({ label, to, Icon, divider }, index) => (
          <Tooltip
            key={label}
            title={condensed ? label : null}
            placement="right"
          >
            <ListItemButtonLink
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
              <Collapse
                orientation="horizontal"
                in={!condensed}
                {...(condenseTimeout && { timeout: index * condenseTimeout })}
              >
                <ListItemText primary={label.toLowerCase()} />
              </Collapse>
            </ListItemButtonLink>
          </Tooltip>
        ))}
      </List>
    </Stack>
  );
};

export default NavList;
