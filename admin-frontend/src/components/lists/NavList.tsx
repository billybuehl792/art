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
import { HomeIcon } from "@/constants/basic";
import { ProjectIcon } from "@/constants/projects";
import { AuthIcon } from "@/constants/auth";

interface NavListProps extends StackProps {
  onNavigate?: VoidFunction;
  slotProps?: { list?: ListProps };
}

const NavList: React.FC<NavListProps> = ({
  onNavigate,
  slotProps,
  ...props
}) => {
  /** Values */

  const items = [
    { label: "Home", Icon: HomeIcon, to: "/" },
    { label: "Projects", Icon: ProjectIcon, to: "/projects" },
    { label: "Authentication", Icon: AuthIcon, to: "/auth" },
  ] as const;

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
