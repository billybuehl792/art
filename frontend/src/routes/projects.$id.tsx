import { createFileRoute, notFound } from "@tanstack/react-router";
import { Container, Stack } from "@mui/material";
import BackButton from "@/components/buttons/BackButton";
import ProjectCard from "@/components/cards/ProjectCard";
import PageHeader from "@/components/layout/PageHeader";
import { projectQueries } from "@/queries/projects";
import { idSchema } from "@/schemas/basic";
import { isAxiosError } from "axios";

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

  return (
    <Container>
      <PageHeader
        title={project.title}
        startContent={<BackButton label={false} size="small" />}
      />
      <Stack sx={{ my: 2 }}>
        <ProjectCard project={project} />
      </Stack>
    </Container>
  );
}
