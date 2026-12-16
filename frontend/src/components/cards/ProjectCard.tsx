import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardMedia,
  Typography,
  type CardProps,
} from "@mui/material";
import MenuOptionsIconButton from "../buttons/MenuOptionsIconButton";
import type { Project } from "@/types/projects";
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
        title={project.title}
        subheader={project.subtitle}
        {...(!!options?.some((o) => o.render !== false) && {
          action: <MenuOptionsIconButton options={options} />,
        })}
      />
      {!!project.mediaUrl && (
        <CardMedia
          component="img"
          height="194"
          image={project.mediaUrl}
          alt="Paella dish"
          sx={{ objectFit: "contain" }}
        />
      )}
      {!!project.description && (
        <CardContent>
          <Typography variant="body2">{project.description}</Typography>
        </CardContent>
      )}
    </Card>
  );
};

export default ProjectCard;
