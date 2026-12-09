import {
  createFileRoute,
  notFound,
  redirect,
  useCanGoBack,
  useRouter,
} from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useSnackbar } from "notistack";
import {
  Card,
  CardContent,
  CardHeader,
  Container,
  Divider,
} from "@mui/material";
import { Delete as DeleteIcon } from "@mui/icons-material";
import useConfirm from "@/hooks/useConfirm";
import MenuOptionsIconButton from "@/components/buttons/MenuOptionsIconButton";
import ProjectForm, {
  type ProjectFormProps,
} from "@/components/forms/ProjectForm";
import ProjectAvatar from "@/components/icons/ProjectAvatar";
import { isSameFile, urlToFile } from "@/utils/files";
import { projectQueries } from "@/queries/projects";
import { uploadQueries } from "@/queries/uploads";
import { idSchema } from "@/schemas/basic";
import { projectUpdateSchema } from "@/schemas/projects";
import { ProjectIcons } from "@/constants/projects";
import type { MenuOption } from "@/types/basic";

export const Route = createFileRoute("/projects/$id/edit")({
  component: RouteComponent,
  beforeLoad: ({ context, location }) => {
    if (!context.authenticated)
      throw redirect({
        to: "/auth",
        search: { redirect: location.href },
      });
  },
  loader: async ({ params, context: { queryClient } }) => {
    const idParse = idSchema.safeParse(params.id);
    if (!idParse.success) throw notFound();

    const project = await queryClient.query(
      projectQueries.projects.project(idParse.data).get(),
    );

    let media: File | null = null;
    try {
      media = project.mediaUrl ? await urlToFile(project.mediaUrl) : null;
    } catch (error) {
      console.error("Failed to fetch media:", error);
    }

    let thumbnail: File | null = null;
    try {
      thumbnail = project.thumbnailUrl
        ? await urlToFile(project.thumbnailUrl)
        : null;
    } catch (error) {
      console.error("Failed to fetch thumbnail:", error);
    }

    return {
      project: { ...project, media, thumbnail },
      crumb: { label: "Edit", Icon: ProjectIcons.Edit },
    };
  },
});

function RouteComponent() {
  /** Values */

  const router = useRouter();
  const navigate = Route.useNavigate();
  const { project } = Route.useLoaderData();
  const canGoBack = useCanGoBack();
  const confirm = useConfirm();
  const snackbar = useSnackbar();

  /** Mutations */

  const uploadCreateMutation = useMutation(uploadQueries.uploads.post());
  const projectUpdateMutation = useMutation(
    projectQueries.projects.project(project.id).patch(),
  );
  const projectDeleteMutation = useMutation(
    projectQueries.projects.project(project.id).delete(),
  );

  /** Callbacks */

  const handleBack = () => {
    if (canGoBack) router.history.back();
    else router.navigate({ to: "/projects" });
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

  const handleProjectUpdate: ProjectFormProps["onSubmit"] = async ({
    media,
    thumbnail,
    ...body
  }) => {
    const mediaBody = media
      ? isSameFile(media, project.media)
        ? { mediaType: undefined, mediaUrl: undefined, thumbnailUrl: undefined }
        : await handleUploadFile(media)
      : { mediaType: null, mediaUrl: null, thumbnailUrl: null };

    if (thumbnail) {
      if (isSameFile(thumbnail, project.thumbnail))
        mediaBody.thumbnailUrl = project.thumbnailUrl;
      else
        mediaBody.thumbnailUrl = (await handleUploadFile(thumbnail)).mediaUrl;
    }

    await projectUpdateMutation.mutateAsync(
      projectUpdateSchema.parse({ ...body, ...mediaBody }),
      {
        onSuccess: async (project) => {
          snackbar.enqueueSnackbar(`Updated Project: "${project.title}"`);
          await navigate({
            to: "/projects/$id",
            params: { id: String(project.id) },
            ignoreBlocker: true,
          });
          await router.invalidate({ sync: true });
        },
        onError: () =>
          snackbar.enqueueSnackbar({
            message: "Failed to update project",
            variant: "error",
          }),
      },
    );
  };

  const handleProjectDelete = () =>
    confirm({
      title: `Delete Project: "${project.title}"?`,
      description:
        "This project and its associated data will be permanently deleted.",
      confirmButton: { children: "Delete", color: "error" },
      cancelButton: { color: "primary" },
    }).then((confirmed) => {
      if (confirmed)
        projectDeleteMutation.mutate(undefined, {
          onSuccess: async () => {
            snackbar.enqueueSnackbar(`Deleted Project: "${project.title}"`);
            await navigate({ to: "/projects" });
          },
          onError: () =>
            snackbar.enqueueSnackbar({
              message: "Failed to delete project",
              variant: "error",
            }),
        });
    });

  /** Options */

  const options: MenuOption[] = [
    {
      id: "delete",
      title: "Delete",
      color: "error",
      Icon: DeleteIcon,
      onClick: handleProjectDelete,
    },
  ];

  return (
    <Container sx={{ py: 2 }}>
      <Card>
        <CardHeader
          title={project.title}
          avatar={<ProjectAvatar project={project} asIcon />}
          action={<MenuOptionsIconButton options={options} />}
        />
        <Divider />
        <CardContent>
          <ProjectForm
            defaultValues={project}
            onSubmit={handleProjectUpdate}
            onCancel={handleBack}
          />
        </CardContent>
      </Card>
    </Container>
  );
}
