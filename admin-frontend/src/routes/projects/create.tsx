import {
  createFileRoute,
  redirect,
  useCanGoBack,
  useRouter,
} from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useSnackbar } from "notistack";
import {
  Breadcrumbs,
  Card,
  CardContent,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import ProjectForm, {
  type ProjectFormProps,
} from "@/components/forms/ProjectForm";
import PageHeader from "@/components/layout/PageHeader";
import Link from "@/components/links/Link";
import { projectQueries } from "@/queries/projects";
import { uploadQueries } from "@/queries/uploads";
import { projectCreateSchema } from "@/schemas/projects";
import type { Project } from "@/types/projects";
import { ProjectIcons } from "@/constants/projects";

export const Route = createFileRoute("/projects/create")({
  component: RouteComponent,
  beforeLoad: ({ context, location }) => {
    if (!context.authenticated)
      throw redirect({
        to: "/auth",
        search: { redirect: location.href },
      });
  },
  loader: () => ({ crumb: { label: "Create", Icon: ProjectIcons.Create } }),
});

function RouteComponent() {
  /** Values */

  const router = useRouter();
  const navigate = Route.useNavigate();
  const canGoBack = useCanGoBack();
  const snackbar = useSnackbar();

  /** Mutations */

  const uploadCreateMutation = useMutation(uploadQueries.uploads.post());
  const projectCreateMutation = useMutation(projectQueries.projects.post());

  /** Callbacks */

  const handleBack = async () => {
    if (canGoBack) router.history.back();
    else await navigate({ to: "/projects" });
  };

  const handleNavigateProject = (project: Project) =>
    navigate({
      to: "/projects/$id",
      params: { id: String(project.id) },
      ignoreBlocker: true,
    });

  const handleFileUpload = async (file: File | null) => {
    if (!file) return undefined;
    return await uploadCreateMutation.mutateAsync(
      { file },
      {
        onError: () =>
          snackbar.enqueueSnackbar({
            message: "Failed to upload file",
            variant: "error",
          }),
      },
    );
  };

  const handleCreateProject: ProjectFormProps["onSubmit"] = async ({
    media,
    ...body
  }) => {
    const mediaBody = await handleFileUpload(media);
    await projectCreateMutation.mutateAsync(
      projectCreateSchema.parse({ ...body, ...mediaBody }),
      {
        onSuccess: (project) => {
          snackbar.enqueueSnackbar(`Created Project: "${project.title}"`);
          handleNavigateProject(project);
        },
        onError: () =>
          snackbar.enqueueSnackbar({
            message: "Error creating project",
            variant: "error",
          }),
      },
    );
  };

  return (
    <Container>
      <PageHeader
        title={
          <Breadcrumbs>
            <Link to="/">Home</Link>
            <Link to="/projects">Projects</Link>
            <Typography>Create</Typography>
          </Breadcrumbs>
        }
      />
      <Stack sx={{ py: 2 }}>
        <Card>
          <CardContent>
            <ProjectForm onSubmit={handleCreateProject} onCancel={handleBack} />
          </CardContent>
        </Card>
      </Stack>
    </Container>
  );
}
