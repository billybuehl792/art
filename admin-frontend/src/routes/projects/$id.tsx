import { ProjectIcons } from "@/constants/projects";
import { projectQueries } from "@/queries/projects";
import { idSchema } from "@/schemas/basic";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { isAxiosError } from "axios";

export const Route = createFileRoute("/projects/$id")({
  loader: async ({ context, params }) => {
    const idParse = idSchema.safeParse(params.id);
    if (!idParse.success) throw notFound();

    try {
      const project = await context.queryClient.query(
        projectQueries.projects.project(idParse.data).get(),
      );
      const Icon =
        project.category === "art"
          ? ProjectIcons.ArtProject
          : ProjectIcons.DevProject;

      return { project, crumb: { label: project.title, Icon } };
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404)
        throw notFound();
      throw error;
    }
  },
});
