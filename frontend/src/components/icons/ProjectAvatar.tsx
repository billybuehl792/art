import React from "react";
import { Avatar, type AvatarProps } from "@mui/material";
import { sxArray } from "@/utils/sx";
import type { Project } from "@/types/projects";
import { ICONS } from "@/constants/icons";

interface ProjectAvatarProps extends AvatarProps {
  project: Project;
  asIcon?: boolean;
}

const ProjectAvatar: React.FC<ProjectAvatarProps> = ({
  project,
  asIcon,
  ...props
}) => {
  /** Values */

  const src = asIcon ? "" : (project?.thumbnailUrl ?? "");
  const Icon = project.category === "art" ? ICONS.Art : ICONS.Dev;

  return (
    <Avatar
      src={src}
      variant={src ? "rounded" : "circular"}
      alt={project.title}
      children={<Icon />}
      {...props}
      sx={sxArray({ bgcolor: "inherit", color: "inherit" }, props?.sx)}
    />
  );
};

export default ProjectAvatar;
