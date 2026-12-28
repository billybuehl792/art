import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Container, Typography } from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import z from "zod";
import PageActions from "@/components/layout/PageActions";
import SearchField, {
  type SearchFieldProps,
} from "@/components/fields/SearchField";
import ScrollTopIconButton from "@/components/buttons/ScrollTopIconButton";
import ProjectList from "@/components/lists/ProjectList";
import { projectQueries } from "@/queries/projects";
import { projectListRequestSchema } from "@/schemas/projects";
import { getExternalUrl } from "@/utils/links";
import { searchParamSchema } from "@/schemas/basic";
import { OptionsIcons } from "@/constants/icons";
import type { Project } from "@/types/projects";
import type { MenuOption } from "@/types/basic";

const category: Project["category"] = "dev";
const validateSearch = z.object({
  search: searchParamSchema,
});

export const Route = createFileRoute("/dev")({
  component: RouteComponent,
  validateSearch,
  search: { middlewares: [stripSearchParams(validateSearch.parse({}))] },
  staticData: { breadcrumb: { label: category } },
});

function RouteComponent() {
  /** Values */

  const { search } = Route.useSearch();
  const navigate = Route.useNavigate();

  /** Queries */

  const projectListQuery = useInfiniteQuery(
    projectQueries.projects.get(
      projectListRequestSchema.parse({ params: { search, category } }),
    ),
  );

  /** Data */

  const projects = projectListQuery.data?.pages.flatMap((p) => p.results) ?? [];

  /** Callbacks */

  const handleOnSearch: SearchFieldProps["onChange"] = (search) =>
    navigate({ search: (prev) => ({ ...prev, search }), replace: true });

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
      title: getExternalUrl(project.link)?.label ?? "View Source",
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
      <PageActions maxWidth="xl">
        <SearchField
          value={search}
          collapsible
          loading={!!search && projectListQuery.isLoading}
          onChange={handleOnSearch}
        />
        <ScrollTopIconButton />
      </PageActions>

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
