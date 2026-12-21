import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Box,
  Dialog,
  type DialogProps,
  dialogClasses,
  DialogContent,
  dialogContentClasses,
  Skeleton,
  styled,
} from "@mui/material";
import DialogHeader, { dialogHeaderClasses } from "../layout/DialogHeader";
import StatusCard from "../cards/StatusCard";
import { projectQueries } from "@/queries/projects";
import type { Project } from "@/types/projects";
import type { MenuOption } from "@/types/basic";

interface ProjectDialogProps extends Omit<DialogProps, "onClose"> {
  project: Project | Project["id"] | null;
  options?: MenuOption[] | ((project: Project) => MenuOption[]);
  onClose: VoidFunction | (() => Promise<void>);
}

const StyledDialog = styled(Dialog)(({ theme, maxWidth }) => ({
  [`& .${dialogClasses.paper}`]: {
    backgroundColor: "transparent",
    boxShadow: "none",
  },
  [`& .${dialogClasses.backdrop}`]: {
    backgroundColor: theme.alpha(theme.palette.background.paper, 0.75),
  },
  [`& .${dialogHeaderClasses.root}`]: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
  },
  [`& .${dialogContentClasses.root}`]: {
    display: "flex",
    position: "absolute",
    top: `${theme.layout.dialog.header.height}px`,
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    alignContent: "center",
    justifyContent: "center",
    overflow: "auto",
    img: {
      width: "100%",
      boxShadow: theme.shadows[1],
      maxWidth: maxWidth ? theme.breakpoints.values[maxWidth] : undefined,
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

  const project = (isId ? projectQuery.data : projectProp) ?? null;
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
        {projectQuery.isLoading ? (
          <StatusCard status="loading" />
        ) : projectQuery.isError ? (
          <StatusCard status="error" message={projectQuery.error.message} />
        ) : project?.mediaUrl ? (
          <Box component="img" src={project.mediaUrl} alt={project.title} />
        ) : (
          <StatusCard status="empty" />
        )}
      </DialogContent>
    </StyledDialog>
  );
};

export default ProjectDialog;
