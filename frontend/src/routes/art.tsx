import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Container, Typography } from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import { z } from "zod";
import PageActions from "@/components/layout/PageActions";
import SearchField, {
  type SearchFieldProps,
} from "@/components/fields/SearchField";
import ScrollTopIconButton from "@/components/buttons/ScrollTopIconButton";
import ProjectDialog from "@/components/modals/ProjectDialog";
import ProjectGrid from "@/components/lists/ProjectGrid";
import { projectQueries } from "@/queries/projects";
import { idSchema, searchParamSchema } from "@/schemas/basic";
import { projectListRequestSchema } from "@/schemas/projects";
import { downloadFile } from "@/utils/files";
import { getExternalUrl } from "@/utils/links";
import { OptionsIcons } from "@/constants/icons";
import type { Project } from "@/types/projects";
import type { MenuOption } from "@/types/basic";

const category: Project["category"] = "art";
const validateSearch = z.object({
  project: idSchema.optional(),
  search: searchParamSchema,
});

export const Route = createFileRoute("/art")({
  component: RouteComponent,
  validateSearch,
  search: { middlewares: [stripSearchParams(validateSearch.parse({}))] },
  staticData: { breadcrumb: { label: category } },
});

function RouteComponent() {
  /** Values */

  const navigate = Route.useNavigate();
  const { project, search } = Route.useSearch();

  /** Queries */

  const projectListQuery = useInfiniteQuery(
    projectQueries.projects.get(
      projectListRequestSchema.parse({ params: { search, category } }),
    ),
  );

  /** Data */

  const projects = projectListQuery.data?.pages.flatMap((p) => p.results) ?? [];
  const selectedProject = project
    ? (projects.find((p) => p.id === project) ?? project)
    : undefined;

  /** Callbacks */

  const handleOnSearch: SearchFieldProps["onChange"] = (search) =>
    navigate({ search: (prev) => ({ ...prev, search }), replace: true });

  const handleProjectOnClick = (project: Project) =>
    navigate({
      search: (prev) => ({ ...prev, project: String(project.id) }),
      resetScroll: false,
      replace: true,
    });

  const handleProjectOnClose = () =>
    navigate({
      search: ({ project: _, ...prev }) => prev,
      resetScroll: false,
      replace: true,
    });

  const handleProjectNavigate = async (project: Project) => {
    await navigate({ to: ".", search: {}, replace: true });
    await navigate({ to: "/projects/$id", params: { id: String(project.id) } });
  };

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
      title: getExternalUrl(project.link)?.label ?? "View Source",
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
    <Container disableGutters maxWidth="lg">
      <Typography variant="h1" children="Art Projects" sx={visuallyHidden} />
      <PageActions maxWidth="xl">
        <SearchField
          value={search}
          collapsible
          loading={!!search && projectListQuery.isLoading}
          onChange={handleOnSearch}
        />
        <ScrollTopIconButton />
      </PageActions>

      <ProjectGrid
        projects={projects}
        hasMore={projectListQuery.hasNextPage}
        loading={projectListQuery.isFetching}
        error={projectListQuery.error}
        onLoadMore={projectListQuery.fetchNextPage}
        onRefetch={projectListQuery.refetch}
        onProjectClick={handleProjectOnClick}
      />
      <ProjectDialog
        open={!!selectedProject}
        project={selectedProject}
        options={selectedProject ? getProjectOptions : undefined}
        onClose={handleProjectOnClose}
      />
    </Container>
  );
}
