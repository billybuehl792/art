import { createFileRoute } from "@tanstack/react-router";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Container, Typography } from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import ProjectList from "@/components/lists/ProjectList";
import { projectQueries } from "@/queries/projects";
import { projectListRequestSchema } from "@/schemas/projects";
import { OptionsIcons } from "@/constants/icons";
import type { Project } from "@/types/projects";
import type { MenuOption } from "@/types/basic";
import { getExternalLinkType } from "@/utils/links";

const category: Project["category"] = "dev";

export const Route = createFileRoute("/dev")({
  component: RouteComponent,
  staticData: { breadcrumb: { label: category } },
});

function RouteComponent() {
  /** Values */

  const navigate = Route.useNavigate();

  /** Queries */

  const projectListQuery = useInfiniteQuery(
    projectQueries.projects.get(
      projectListRequestSchema.parse({ params: { category } }),
    ),
  );

  /** Data */

  const projects = projectListQuery.data?.pages.flatMap((p) => p.results) ?? [];

  /** Callbacks */

  const handleProjectNavigate = (project: Project) =>
    navigate({
      to: "/projects/$id",
      params: { id: String(project.id) },
    });

  const getProjectOptions = (project: Project): MenuOption[] => [
    {
      id: "view",
      title: "View",
      Icon: OptionsIcons.View,
      onClick: () => handleProjectNavigate(project),
    },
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
  ];

  return (
    <Container sx={{ py: 2 }}>
      <Typography variant="h1" children="Dev Projects" sx={visuallyHidden} />
      <ProjectList
        projects={projects}
        hasMore={projectListQuery.hasNextPage}
        loading={projectListQuery.isFetching}
        error={projectListQuery.error}
        onLoadMore={projectListQuery.fetchNextPage}
        onRefetch={projectListQuery.refetch}
        slotProps={{
          card: (project) => ({
            options: getProjectOptions(project),
            onClick: handleProjectNavigate,
          }),
        }}
      />
    </Container>
  );
}
