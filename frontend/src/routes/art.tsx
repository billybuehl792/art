import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { z } from "zod";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Container, Paper, Typography } from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import SearchField, {
  type SearchFieldProps,
} from "@/components/fields/SearchField";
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

  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const selectedProjectId = search.project;

  /** Queries */

  const projectListQuery = useInfiniteQuery(
    projectQueries.projects.get(
      projectListRequestSchema.parse({
        params: { search: search.search, category },
      }),
    ),
  );

  /** Data */

  const projects = projectListQuery.data?.pages.flatMap((p) => p.results) ?? [];
  const selectedProject = selectedProjectId
    ? (projects.find((p) => p.id === selectedProjectId) ?? selectedProjectId)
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
      <Paper
        elevation={0}
        children={
          <SearchField
            value={search.search}
            loading={!!search.search && projectListQuery.isLoading}
            onChange={handleOnSearch}
          />
        }
        sx={(theme) => ({
          position: "fixed",
          top: theme.spacing(1.5),
          right: theme.spacing(1.5),
          zIndex: theme.zIndex.appBar,
          borderRadius: 9999,
          overflow: "hidden",
          [theme.breakpoints.down("sm")]: {
            top: theme.layout.appBar.height + 12,
          },
        })}
      />

      <ProjectGrid
        projects={projects}
        hasMore={projectListQuery.hasNextPage}
        loading={projectListQuery.isFetching}
        error={projectListQuery.error}
        onLoadMore={projectListQuery.fetchNextPage}
        onRefetch={projectListQuery.refetch}
        slotProps={{
          card: (project) => ({ onClick: () => handleProjectOnClick(project) }),
        }}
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
