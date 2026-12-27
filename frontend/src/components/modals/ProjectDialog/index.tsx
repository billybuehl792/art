import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  styled,
  containerClasses,
  dialogClasses,
  typographyClasses,
  Dialog,
  Stack,
  Typography,
  Container,
  type DialogProps,
} from "@mui/material";
import ProjectDialogContentViewer from "./ProjectDialogContentViewer";
import StatusCard from "../../cards/StatusCard";
import MenuOptionsIconButton from "@/components/buttons/MenuOptionsIconButton";
import CloseIconButton from "@/components/buttons/CloseIconButton";
import { projectQueries } from "@/queries/projects";
import { truncateText } from "@/utils/sx";
import type { Project } from "@/types/projects";
import type { MenuOption } from "@/types/basic";

interface ProjectDialogProps extends Omit<DialogProps, "onClose"> {
  project?: Project | Project["id"];
  options?: MenuOption[] | ((project: Project) => MenuOption[]);
  onClose: VoidFunction | (() => Promise<void>);
}

const StyledDialog = styled(Dialog)(({ theme }) => ({
  [`> .${dialogClasses.backdrop}`]: {
    backgroundColor: theme.alpha(theme.palette.background.paper, 0.75),
  },
  [`& .${dialogClasses.paper}`]: {
    position: "relative",
    backgroundColor: "transparent",
    boxShadow: "none",
    overflow: "hidden",
  },
}));

const DialogHeader = styled(Stack)(({ theme }) => ({
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  height: theme.layout.appBar.height,
  backgroundColor: theme.palette.background.paper,
  borderBottom: `1px solid ${theme.palette.divider}`,
  zIndex: 1,
  [`> .${containerClasses.root}`]: {
    display: "flex",
    height: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    [`& .${typographyClasses.root}`]: truncateText(),
  },
}));

const DialogContent = styled(Stack)(({ theme }) => ({
  position: "relative",
  display: "block",
  width: "100%",
  height: "100%",
  marginTop: theme.layout.appBar.height,
  padding: theme.spacing(2),
  overflow: "auto",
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
      <DialogHeader>
        <Container maxWidth={maxWidth}>
          <Stack sx={{ overflow: "hidden" }}>
            <Typography variant="h1">{project?.title}</Typography>
            <Typography variant="h2">{project?.subtitle}</Typography>
          </Stack>
          <Stack direction="row" spacing={1}>
            <MenuOptionsIconButton options={options} />
            <CloseIconButton onClick={handleOnClose} />
          </Stack>
        </Container>
      </DialogHeader>
      <DialogContent onClick={handleOnClose}>
        {projectQuery.isLoading ? (
          <StatusCard status="loading" />
        ) : projectQuery.isError ? (
          <StatusCard status="error" message={projectQuery.error.message} />
        ) : (
          <ProjectDialogContentViewer project={project} />
        )}
      </DialogContent>
    </StyledDialog>
  );
};

export default ProjectDialog;
