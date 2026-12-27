import { styled, Box, type BoxProps } from "@mui/material";
import StatusCard from "@/components/cards/StatusCard";
import ExternalUrlPlayer from "@/components/viewers/ExternalUrlPlayer";
import type { Project } from "@/types/projects";

interface ProjectDialogContentViewerProps extends BoxProps {
  project?: Project;
}

const classes = {
  img: "project-content-viewer-img",
  player: "project-content-viewer-player",
};

const StyledBox = styled(Box)(({ theme }) => ({
  display: "flex",
  width: "100%",
  height: "100%",
  minHeight: 400,
  alignItems: "center",
  justifyContent: "center",
  [`> .${classes.img}`]: {
    display: "block",
    maxWidth: "min(100%, 800px)",
    maxHeight: "min(100%, 800px)",
    boxShadow: theme.shadows[1],
    borderRadius: theme.shape.borderRadius,
  },
  [`> .${classes.player}`]: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
  },
}));

const ProjectDialogContentViewer: React.FC<ProjectDialogContentViewerProps> = ({
  project,
  ...props
}) => {
  return (
    <StyledBox {...props}>
      {project?.mediaUrl ? (
        <Box
          component="img"
          className={classes.img}
          src={project.mediaUrl}
          alt={project.title}
        />
      ) : project?.link ? (
        <ExternalUrlPlayer
          className={classes.player}
          title={project.title}
          href={project.link}
        />
      ) : (
        <StatusCard status="empty" />
      )}
    </StyledBox>
  );
};

export default ProjectDialogContentViewer;
