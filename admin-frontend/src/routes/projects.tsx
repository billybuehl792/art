import { ProjectIcons } from "@/constants/projects";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/projects")({
  loader: () => ({ crumb: { label: "Projects", Icon: ProjectIcons.Project } }),
});
