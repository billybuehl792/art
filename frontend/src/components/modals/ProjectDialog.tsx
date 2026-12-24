import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Box,
  Dialog,
  type DialogProps,
  DialogContent,
  Skeleton,
  styled,
  boxClasses,
  dialogClasses,
  dialogContentClasses,
} from "@mui/material";
import DialogHeader, { dialogHeaderClasses } from "../layout/DialogHeader";
import StatusCard from "../cards/StatusCard";
import YouTubePlayer from "../viewers/YouTubePlayer";
import { projectQueries } from "@/queries/projects";
import type { Project } from "@/types/projects";
import type { MenuOption } from "@/types/basic";

interface ProjectDialogProps extends Omit<DialogProps, "onClose"> {
  project: Project | Project["id"] | null;
  options?: MenuOption[] | ((project: Project) => MenuOption[]);
  onClose: VoidFunction | (() => Promise<void>);
}

const StyledDialog = styled(Dialog)(({ theme, maxWidth }) => ({
  [`> .${dialogClasses.backdrop}`]: {
    backgroundColor: theme.alpha(theme.palette.background.paper, 0.75),
  },
  [`> .${dialogClasses.container}`]: {
    [`> .${dialogClasses.paper}`]: {
      backgroundColor: "transparent",
      boxShadow: "none",
      [`> .${dialogHeaderClasses.root}`]: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
      },
      [`> .${dialogContentClasses.root}`]: {
        display: "flex",
        position: "absolute",
        top: `${theme.layout.dialog.header.height}px`,
        bottom: 0,
        left: 0,
        right: 0,
        overflow: "auto",
        [`> .${boxClasses.root}`]: {
          width: "100%",
          maxWidth: maxWidth ? maxWidth : undefined,
          height: "100%",
          minHeight: 400,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          [theme.breakpoints.down("sm")]: { minHeight: 200 },
          img: {
            maxWidth: "100%",
            maxHeight: "100%",
            boxShadow: theme.shadows[1],
          },
        },
      },
    },
  },
}));

const ProjectDialog: React.FC<ProjectDialogProps> = ({
  open: openProp,
  project: projectProp,
  options: optionsProp,
  maxWidth = "lg",
  onClose,
  onTransitionExited,
  ...props
}) => {
  /** Values */

  const [closing, setClosing] = useState(false);
  const open = openProp && !closing;

  const isId = typeof projectProp === "number";
  const projectId = isId ? projectProp : (projectProp?.id ?? 0);

  /** Queries */

  const projectQuery = useQuery({
    ...projectQueries.projects.project(projectId).get(),
    enabled: isId,
  });

  /** Data */

  const project = (isId ? projectQuery.data : projectProp) ?? undefined;
  const title = projectQuery.isLoading ? (
    <Skeleton width={160} sx={{ maxWidth: "100%" }} />
  ) : (
    project?.title
  );
  const options =
    (!!project &&
      !!optionsProp &&
      (typeof optionsProp === "function"
        ? optionsProp(project)
        : optionsProp
      ).filter(({ render }) => render !== false)) ||
    [];

  /** Callbacks */

  const handleOnClose = () => setClosing(true);

  const handleOnClosed = async () => {
    await onClose();
    setClosing(false);
    onTransitionExited?.();
  };

  const renderContent = (project?: Project) =>
    project?.mediaUrl ? (
      <Box component="img" src={project.mediaUrl} alt={project.title} />
    ) : project?.link ? (
      <YouTubePlayer url={project.link} />
    ) : (
      <StatusCard status="empty" />
    );

  return (
    <StyledDialog
      open={open}
      fullScreen
      closeAfterTransition
      maxWidth={maxWidth}
      onClose={handleOnClose}
      onTransitionExited={handleOnClosed}
      slotProps={{ transition: { mountOnEnter: true, unmountOnExit: true } }}
      {...props}
    >
      <DialogHeader
        title={title}
        subheader={project?.subtitle}
        maxWidth={maxWidth}
        options={options}
        onClose={handleOnClose}
      />
      <DialogContent onClick={handleOnClose}>
        <Box>
          {projectQuery.isLoading ? (
            <StatusCard status="loading" />
          ) : projectQuery.isError ? (
            <StatusCard status="error" message={projectQuery.error.message} />
          ) : (
            renderContent(project)
          )}
        </Box>
      </DialogContent>
    </StyledDialog>
  );
};

export default ProjectDialog;
