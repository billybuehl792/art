import React from "react";
import {
  Divider,
  List,
  ListItemIcon,
  ListItemText,
  Stack,
  type ListProps,
  type StackProps,
} from "@mui/material";
import ListItemButtonLink from "../links/ListItemButtonLink";
import { BasicIcons } from "@/constants/basic";
import { ProjectIcons } from "@/constants/projects";
import { AuthIcons } from "@/constants/auth";

interface NavListProps extends StackProps {
  onNavigate?: VoidFunction;
  slotProps?: { list?: ListProps };
}

const items = [
  { label: "Home", Icon: BasicIcons.Home, to: "/" },
  { label: "Projects", Icon: ProjectIcons.Project, to: "/projects" },
  { label: "Authentication", Icon: AuthIcons.Auth, to: "/auth" },
] as const;

const NavList: React.FC<NavListProps> = ({
  onNavigate,
  slotProps,
  ...props
}) => {
  return (
    <Stack divider={<Divider />} {...props}>
      <List {...slotProps?.list}>
        {items.map((item) => (
          <ListItemButtonLink
            key={item.label}
            to={item.to}
            activeProps={{ "data-active": true }}
            onClick={onNavigate}
          >
            <ListItemIcon children={<item.Icon />} />
            <ListItemText primary={item.label} />
          </ListItemButtonLink>
        ))}
      </List>
    </Stack>
  );
};

export default NavList;
