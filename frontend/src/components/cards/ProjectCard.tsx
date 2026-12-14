import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardMedia,
  Typography,
  type CardProps,
} from "@mui/material";
import type { Project } from "@/types/projects";

interface ProjectCardProps extends CardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, ...props }) => {
  return (
    <Card {...props}>
      <CardHeader title={project.title} subheader={project.subtitle} />
      <CardContent>
        <Typography variant="body2">{project.description}</Typography>
      </CardContent>
      {!!project.mediaUrl && (
        <CardMedia
          component="img"
          height="194"
          image={project.mediaUrl}
          alt="Paella dish"
          sx={{ objectFit: "contain" }}
        />
      )}
    </Card>
  );
};

export default ProjectCard;
