import React from "react";
import type { Project } from "@/types/projects";
import {
  Card,
  CardContent,
  CardHeader,
  CardMedia,
  Typography,
  type CardProps,
} from "@mui/material";
import ProjectAvatar from "../icons/ProjectAvatar";
import MenuOptionsIconButton from "../buttons/MenuOptionsIconButton";
import type { MenuOption } from "@/types/basic";

interface ProjectCardProps extends CardProps {
  project: Project;
  options?: MenuOption[];
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  options,
  ...props
}) => {
  return (
    <Card {...props}>
      <CardHeader
        avatar={<ProjectAvatar project={project} asIcon />}
        title={project.title}
        subheader={project.subtitle}
        {...(options?.length && {
          action: <MenuOptionsIconButton options={options} />,
        })}
      />
      {!!project.mediaUrl && (
        <CardMedia
          component="img"
          height="194"
          image={project.mediaUrl}
          sx={{ objectFit: "contain" }}
        />
      )}
      {!!project.description && (
        <CardContent>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {project.description}
          </Typography>
        </CardContent>
      )}
    </Card>
  );
};

export default ProjectCard;
