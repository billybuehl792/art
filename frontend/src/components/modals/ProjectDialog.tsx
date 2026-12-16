import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  alpha,
  Box,
  Dialog,
  DialogContent,
  Skeleton,
  styled,
  type DialogProps,
} from "@mui/material";
import DialogHeader from "../layout/DialogHeader";
import StatusCard from "../cards/StatusCard";
import { projectQueries } from "@/queries/projects";
import type { Project } from "@/types/projects";
import type { MenuOption } from "@/types/basic";

interface ProjectDialogProps extends Omit<DialogProps, "onClose"> {
  project: Project | Project["id"] | null;
  options?: MenuOption[] | ((project: Project) => MenuOption[]);
  onClose: VoidFunction | (() => Promise<void>);
}

const classes = {
  header: "project-dialog-header",
  content: "project-dialog-content",
};

const StyledDialog = styled(Dialog)(({ theme }) => {
  return {
    [`& .${classes.header}`]: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
    },
    [`& .${classes.content}`]: {
      position: "absolute",
      top: `${theme.layout.dialog.header.height}px`,
      bottom: 0,
      left: 0,
      right: 0,
      overflow: "auto",
      "& .MuiCard-root": { backgroundColor: "transparent", border: "none" },
    },
  };
});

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
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: ({ palette }) =>
              alpha(palette.background.paper, 0.75),
          },
        },
        paper: { sx: { bgcolor: "transparent", boxShadow: "none" } },
        transition: { mountOnEnter: true, unmountOnExit: true },
      }}

      {...props}
    >
      <DialogHeader
        className={classes.header}
        title={title}
        subheader={project?.subtitle}
        maxWidth={maxWidth}
        options={options}
        onClose={handleOnClose}
      />
      <DialogContent
        className={classes.content}
        onClick={handleOnClose}
        sx={{
          alignContent: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "auto",
        }}
      >
        {projectQuery.isLoading ? (
          <StatusCard status="loading" />
        ) : projectQuery.isError ? (
          <StatusCard status="error" message={projectQuery.error.message} />
        ) : project?.mediaUrl ? (
          <Box
            component="img"
            src={project.mediaUrl}
            alt={project.title}
            sx={(theme) => ({
              width: "100%",
              boxShadow: theme.shadows[1],
              ...(!!maxWidth && {
                maxWidth: theme.breakpoints.values[maxWidth],
              }),
            })}
          />
        ) : (
          <StatusCard status="empty" />
        )}
      </DialogContent>
    </StyledDialog>
  );
};

export default ProjectDialog;
