import {
  createFileRoute,
  stripSearchParams,
  useNavigate,
} from "@tanstack/react-router";
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useSnackbar } from "notistack";
import {
  Breadcrumbs,
  Container,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import {
  Delete as DeleteIcon,
  Edit as EditIcon,
  Info as InfoIcon,
} from "@mui/icons-material";
import useConfirm from "@/hooks/useConfirm";
import Link from "@/components/links/Link";
import PageHeader from "@/components/layout/PageHeader";
import SearchField from "@/components/fields/SearchField";
import ProjectList, {
  type ProjectListProps,
} from "@/components/lists/ProjectList";
import { projectQueries } from "@/queries/projects";
import { projectListRequestSchema } from "@/schemas/projects";
import { reorderInfiniteData } from "@/utils/queries";
import type { Project } from "@/types/projects";
import type { MenuOption } from "@/types/basic";
import { authQueries } from "@/queries/auth";

const validateSearch = projectListRequestSchema.shape.params;
const tabs = [
  { value: null, label: "All" },
  { value: "art", label: "Art" },
  { value: "dev", label: "Dev" },
] as const;

export const Route = createFileRoute("/_app/projects/")({
  validateSearch,
  search: { middlewares: [stripSearchParams(validateSearch.parse({}))] },
  component: RouteComponent,
});

function RouteComponent() {
  /** Values */

  const navigate = useNavigate({ from: Route.fullPath });
  const params = Route.useSearch();
  const queryClient = useQueryClient();
  const confirm = useConfirm();
  const snackbar = useSnackbar();

  /** Queries */

  const meQuery = useQuery(authQueries.me.get());
  const projectListQueryOptions = projectQueries.projects.get({ params });
  const projectListQuery = useInfiniteQuery(projectListQueryOptions);

  /** Data */

  const isAuthenticated = meQuery.isSuccess && meQuery.data.data.authenticated;
  const isSortable = isAuthenticated && !!params.category && !params.search;
  const projects =
    projectListQuery.data?.pages.flatMap((page) => page.data.results) ?? [];

  /** Mutations */

  const projectDeleteMutation = useMutation(projectQueries.projects.delete());
  const projectListReorderMutation = useMutation(
    projectQueries.projects.reorder(),
  );

  /** Callbacks */

  const handleOnSearch = (search: string) =>
    navigate({
      search: (params) => ({ ...params, search, page: 1 }),
      replace: true,
    });

  const handleOnTabChange = (tab: (typeof tabs)[number]["value"]) =>
    navigate({
      search: (params) => ({ ...params, category: tab, page: 1 }),
      replace: true,
    });

  const handleProjectOnClick = (project: Project) =>
    navigate({ to: "$id", params: { id: String(project.id) } });

  const handleProjectEdit = (project: Project) =>
    navigate({ to: "$id/edit", params: { id: String(project.id) } });

  const handleProjectDelete = (project: Project) =>
    confirm({
      title: `Delete "${project.title}"?`,
      description:
        "This project and its associated data will be permanently deleted.",
      confirmButton: { children: "Delete", color: "error" },
      cancelButton: { color: "primary" },
    }).then((confirmed) => {
      if (confirmed)
        projectDeleteMutation.mutate(project.id, {
          onSuccess: () =>
            snackbar.enqueueSnackbar(`Deleted Project: "${project.title}"`),
          onError: () =>
            snackbar.enqueueSnackbar({
              message: `Error while deleting project:  "${project.title}"`,
              variant: "error",
            }),
        });
    });

  const handleOnSort: ProjectListProps["onSort"] = async ({
    targetId,
    afterId,
    sorted,
  }) => {
    if (!isSortable || !projectListQuery.data || !params.category) return;

    await queryClient.cancelQueries(projectListQueryOptions);

    const sortedProjects = reorderInfiniteData(projectListQuery.data, sorted);
    queryClient.setQueryData(projectListQueryOptions.queryKey, sortedProjects);

    const body = { targetId, afterId, category: params.category };
    await projectListReorderMutation.mutateAsync(body, {
      onSettled: (_, error) =>
        snackbar.enqueueSnackbar({
          message: "Projects reordered",
          variant: error ? "error" : "success",
        }),
    });
  };

  /** Options */

  const getProjectOptions = (project: Project): MenuOption[] => [
    {
      id: "view",
      title: "View",
      Icon: InfoIcon,
      onClick: () => handleProjectOnClick(project),
    },
    {
      id: "edit",
      title: "Edit",
      Icon: EditIcon,
      disabled: !isAuthenticated,
      onClick: () => handleProjectEdit(project),
    },
    {
      id: "delete",
      title: "Delete",
      color: "error",
      Icon: DeleteIcon,
      disabled: !isAuthenticated,
      onClick: () => handleProjectDelete(project),
    },
  ];

  return (
    <Container>
      <PageHeader
        title={
          <Breadcrumbs>
            <Link to="/">Home</Link>
            <Typography>Projects</Typography>
          </Breadcrumbs>
        }
        endContent={
          <Link to="/projects/create" disabled={!isAuthenticated}>
            Create
          </Link>
        }
        bottomContent={
          <Stack spacing={1}>
            <SearchField
              value={params?.search || ""}
              onChange={handleOnSearch}
            />
            <Tabs
              value={params?.category ?? null}
              onChange={(_, value) => handleOnTabChange(value)}
            >
              {tabs.map((tab) => (
                <Tab key={tab.label} value={tab.value} label={tab.label} />
              ))}
            </Tabs>
          </Stack>
        }
      />
      <ProjectList
        projects={projects}
        hasMore={projectListQuery.hasNextPage}
        loading={projectListQuery.isFetching}
        error={projectListQuery.error}
        onLoadMore={projectListQuery.fetchNextPage}
        onRefetch={projectListQuery.refetch}
        {...(isSortable && { onSort: handleOnSort })}
        sx={{ py: 2 }}
        slotProps={{
          card: (project) => ({
            options: getProjectOptions(project),
            onClick: handleProjectOnClick,
          }),
        }}
      />
    </Container>
  );
}
