import { createFileRoute, notFound } from "@tanstack/react-router";
import { isAxiosError } from "axios";
import { Container, Stack } from "@mui/material";
import BackButton from "@/components/buttons/BackButton";
import ProjectCard from "@/components/cards/ProjectCard";
import PageHeader from "@/components/layout/PageHeader";
import { projectQueries } from "@/queries/projects";
import { idSchema } from "@/schemas/basic";
import { OptionsIcons } from "@/constants/icons";
import { downloadFile } from "@/utils/files";
import { getExternalLinkType } from "@/utils/links";
import type { MenuOption } from "@/types/basic";

export const Route = createFileRoute("/projects/$id")({
  component: RouteComponent,
  loader: async ({ params, context }) => {
    const idParse = idSchema.safeParse(params.id);
    if (!idParse.success) throw notFound();

    try {
      return await context.queryClient.query(
        projectQueries.projects.project(idParse.data).get(),
      );
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404)
        throw notFound();
      throw error;
    }
  },
  staticData: { breadcrumb: { label: "project" } },
});

function RouteComponent() {
  /** Values */

  const project = Route.useLoaderData();

  const options: MenuOption[] = [
    {
      id: "source",
      render: !!project.link,
      title: getExternalLinkType(project.link) ?? "View Source",
      Icon: OptionsIcons.Link,
      onClick: () => {
        if (project.link)
          window.open(project.link, "_blank", "noopener,noreferrer");
      },
    },
    {
      id: "download",
      render: !!project.mediaUrl,
      title: "Download",
      Icon: OptionsIcons.Download,
      onClick: () => {
        if (project.mediaUrl) downloadFile(project.mediaUrl, project.title);
      },
    },
  ];

  return (
    <Container>
      <PageHeader
        title={project.title}
        startContent={<BackButton label={false} />}
      />
      <Stack sx={{ my: 2 }}>
        <ProjectCard project={project} options={options} />
      </Stack>
    </Container>
  );
}
