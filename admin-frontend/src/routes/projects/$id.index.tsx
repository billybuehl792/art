import { createFileRoute, useLoaderData } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useSnackbar } from "notistack";
import { Container } from "@mui/material";
import useConfirm from "@/hooks/useConfirm";
import ProjectCard from "@/components/cards/ProjectCard";
import { projectQueries } from "@/queries/projects";
import { ProjectIcons } from "@/constants/projects";
import type { MenuOption } from "@/types/basic";

export const Route = createFileRoute("/projects/$id/")({
  component: RouteComponent,
});

function RouteComponent() {
  /** Values */

  const context = Route.useRouteContext();
  const loaderData = useLoaderData({ from: "/projects/$id" });
  const navigate = Route.useNavigate();
  const confirm = useConfirm();
  const snackbar = useSnackbar();

  const project = loaderData.project;
  const isAuthenticated = context.authenticated;

  /** Mutations */

  const projectDeleteMutation = useMutation(
    projectQueries.projects.project(project.id).delete(),
  );

  /** Callbacks */

  const handleProjectEdit = () =>
    navigate({ to: "/projects/$id/edit", params: { id: String(project.id) } });

  const handleProjectDelete = async () => {
    const confirmed = await confirm({
      title: `Delete Project: "${project.title}"?`,
      description:
        "This project and its associated data will be permanently deleted.",
      confirmButton: { children: "Delete", color: "error" },
      cancelButton: { color: "primary" },
    });

    if (confirmed)
      projectDeleteMutation.mutate(undefined, {
        onSuccess: () => {
          snackbar.enqueueSnackbar(`Deleted Project: "${project.title}"`);
          navigate({ to: "/projects" });
        },
        onError: () =>
          snackbar.enqueueSnackbar({
            message: "Failed to delete project",
            variant: "error",
          }),
      });
  };

  /** Options */

  const options: MenuOption[] = [
    {
      id: "edit",
      title: "Edit",
      disabled: !isAuthenticated,
      Icon: ProjectIcons.Edit,
      onClick: handleProjectEdit,
    },
    {
      id: "delete",
      title: "Delete",
      color: "error",
      disabled: !isAuthenticated,
      Icon: ProjectIcons.Delete,
      onClick: handleProjectDelete,
    },
  ];

  return (
    <Container sx={{ py: 2 }}>
      <ProjectCard project={project} options={options} />
    </Container>
  );
}
