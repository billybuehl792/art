import React from "react";
import { Avatar, Badge, type AvatarProps } from "@mui/material";
import { ProjectIcons } from "@/constants/projects";
import { sxArray } from "@/utils/sx";
import type { Project } from "@/types/projects";

interface ProjectAvatarProps extends AvatarProps {
  project: Project;
}

const ProjectAvatar: React.FC<ProjectAvatarProps> = ({ project, ...props }) => {
  /** Values */

  const src = project?.thumbnailUrl ?? "";
  const Icon =
    project.category === "art"
      ? ProjectIcons.ArtProject
      : ProjectIcons.DevProject;

  const avatar = (
    <Avatar
      src={src}
      variant="circular"
      alt={project.title}
      {...props}
      sx={sxArray(
        (theme) => ({
          bgcolor: "primary.main",
          border: `1px solid ${theme.palette.divider}`,
        }),
        props?.sx,
      )}
    >
      <Icon />
    </Avatar>
  );

  return src ? (
    <Badge
      overlap="circular"
      color="primary"
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      badgeContent={<Icon sx={{ fontSize: "inherit" }} />}
      sx={{ "& .MuiBadge-badge": { aspectRatio: 1 } }}
    >
      {avatar}
    </Badge>
  ) : (
    avatar
  );
};

export default ProjectAvatar;
