import React from "react";
import { Avatar, type AvatarProps } from "@mui/material";
import { ProjectIcons } from "@/constants/projects";
import { sxArray } from "@/utils/sx";
import type { Project } from "@/types/projects";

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
  const Icon =
    project.category === "art"
      ? ProjectIcons.ArtProject
      : ProjectIcons.DevProject;

  return (
    <Avatar
      src={src}
      variant={src ? "rounded" : "circular"}
      alt={project.title}
      children={<Icon />}
      {...props}
      sx={sxArray({ bgcolor: "primary.main" }, props?.sx)}
    />
  );
};

export default ProjectAvatar;
