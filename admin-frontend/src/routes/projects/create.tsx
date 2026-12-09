import {
  createFileRoute,
  redirect,
  useCanGoBack,
  useRouter,
} from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useSnackbar } from "notistack";
import { Card, CardContent, Container } from "@mui/material";
import ProjectForm, {
  type ProjectFormProps,
} from "@/components/forms/ProjectForm";
import { projectQueries } from "@/queries/projects";
import { uploadQueries } from "@/queries/uploads";
import { projectCreateSchema } from "@/schemas/projects";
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

  const handleUploadFile = (file: File) =>
    uploadCreateMutation.mutateAsync(
      { file },
      {
        onError: () =>
          snackbar.enqueueSnackbar({
            message: "Failed to upload file",
            variant: "error",
          }),
      },
    );

  const handleCreateProject: ProjectFormProps["onSubmit"] = async ({
    media,
    thumbnail,
    ...body
  }) => {
    const mediaBody = media
      ? await handleUploadFile(media)
      : { mediaType: null, mediaUrl: null, thumbnailUrl: null };
    if (thumbnail)
      mediaBody.thumbnailUrl = (await handleUploadFile(thumbnail)).mediaUrl;

    await projectCreateMutation.mutateAsync(
      projectCreateSchema.parse({ ...body, ...mediaBody }),
      {
        onSuccess: async (project) => {
          snackbar.enqueueSnackbar(`Created Project: "${project.title}"`);
          await navigate({
            to: "/projects/$id",
            params: { id: String(project.id) },
            ignoreBlocker: true,
          });
          await router.invalidate({ sync: true });
        },
        onError: () =>
          snackbar.enqueueSnackbar({
            message: "Failed to create project",
            variant: "error",
          }),
      },
    );
  };

  return (
    <Container sx={{ py: 2 }}>
      <Card>
        <CardContent>
          <ProjectForm onSubmit={handleCreateProject} onCancel={handleBack} />
        </CardContent>
      </Card>
    </Container>
  );
}
