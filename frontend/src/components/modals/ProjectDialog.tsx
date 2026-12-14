import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Box,
  CardHeader,
  Dialog,
  DialogContent,
  Skeleton,
  Stack,
  styled,
  type BoxProps,
  type DialogProps,
} from "@mui/material";
import StatusCard from "../cards/StatusCard";
import CloseIconButton from "../buttons/CloseIconButton";
import MenuOptionsIconButton from "../buttons/MenuOptionsIconButton";
import { projectQueries } from "@/queries/projects";
import { sxArray } from "@/utils/sx";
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
  const headerHeight = 80;
  return {
    [`& .${classes.header}`]: {
      position: "fixed",
      height: headerHeight,
      top: 0,
      left: 0,
      right: 0,
      backgroundColor: theme.palette.background.paper,
    },
    [`& .${classes.content}`]: {
      position: "absolute",
      top: `${headerHeight}px`,
      bottom: 0,
      left: 0,
      right: 0,
      alignContent: "center",
      overflow: "auto",
    },
  };
});

const ProjectDialog: React.FC<ProjectDialogProps> = ({
  open: openProp,
  project: projectProp,
  options: optionsProp,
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
      onClose={handleOnClose}
      onTransitionExited={handleOnClosed}
      slotProps={{
        paper: { sx: { backgroundColor: "transparent" } },
        transition: { mountOnEnter: true, unmountOnExit: true },
      }}

      {...props}
    >
      <CardHeader
        className={classes.header}
        title={
          projectQuery.isLoading ? (
            <Skeleton width={160} sx={{ maxWidth: "100%" }} />
          ) : (
            project?.title
          )
        }
        subheader={project?.subtitle}
        action={
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            {!!options.length && <MenuOptionsIconButton options={options} />}
            <CloseIconButton onClick={handleOnClose} />
          </Stack>
        }
      />
      <DialogContent className={classes.content} onClick={handleOnClose}>
        {projectQuery.isLoading ? (
          <StatusCard status="loading" />
        ) : projectQuery.isError ? (
          <StatusCard status="error" message={projectQuery.error.message} />
        ) : project?.mediaUrl ? (
          <ProjectDialogImage project={project} />
        ) : (
          <StatusCard status="empty" />
        )}
      </DialogContent>
    </StyledDialog>
  );
};

const ProjectDialogImage: React.FC<BoxProps & { project: Project }> = ({
  project,
  ...props
}) => {
  /** Values */

  const [zoom, setZoom] = useState(1);

  const width = `${100 * zoom}%`;
  const cursor = zoom <= 1 ? "zoom-in" : "zoom-out";

  /** Callbacks */

  const handleImageClick: BoxProps["onClick"] = (event) => {
    event.stopPropagation();
    setZoom((prev) => (prev > 1 || event.altKey ? 1 : Math.min(prev + 1, 3)));
  };

  return (
    <Box
      component="img"
      src={project?.mediaUrl ?? ""}
      alt={project?.title ?? "Project"}
      onClick={handleImageClick}
      {...props}
      sx={sxArray(
        (theme) => ({
          width,
          objectFit: "contain",
          cursor,
          transition: theme.transitions.create(["width"], {
            duration: theme.transitions.duration.short,
            easing: theme.transitions.easing.easeInOut,
          }),
        }),
        props?.sx,
      )}
    />
  );
};

export default ProjectDialog;
