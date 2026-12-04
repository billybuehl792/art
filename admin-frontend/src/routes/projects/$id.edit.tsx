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
  Stack,
} from "@mui/material";
import { Delete as DeleteIcon } from "@mui/icons-material";
import useConfirm from "@/hooks/useConfirm";
import ProjectForm, {
  type ProjectFormProps,
} from "@/components/forms/ProjectForm";
import { idSchema } from "@/schemas/basic";
import { projectUpdateSchema } from "@/schemas/projects";
import { isSameFile, urlToFile } from "@/utils/files";
import { projectQueries } from "@/queries/projects";
import { uploadQueries } from "@/queries/uploads";
import { ProjectIcons } from "@/constants/projects";
import type { MenuOption } from "@/types/basic";
import type { Project } from "@/types/projects";
import ProjectAvatar from "@/components/icons/ProjectAvatar";
import MenuOptionsIconButton from "@/components/buttons/MenuOptionsIconButton";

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
      console.error("Failed to fetch media or thumbnail:", error);
    }

    return {
      project: { ...project, media },
      crumb: { label: "Edit", Icon: ProjectIcons.Edit },
    };
  },
});

function RouteComponent() {
  /** Values */

  const router = useRouter();
  const navigate = Route.useNavigate();
  const loaderData = Route.useLoaderData();
  const canGoBack = useCanGoBack();
  const confirm = useConfirm();
  const snackbar = useSnackbar();

  const { media, ...project } = loaderData.project;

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

  const handleProjectNavigate = (project: Project) =>
    navigate({
      to: "/projects/$id",
      params: { id: String(project.id) },
      ignoreBlocker: true,
    });

  const handleFileUpload = async (file: File | null) => {
    if (!file) return { mediaType: null, mediaUrl: null, thumbnailUrl: null };
    if (media && isSameFile(media, file)) return undefined;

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

  const handleProjectUpdate: ProjectFormProps["onSubmit"] = async ({
    media,
    ...body
  }) => {
    const mediaBody = await handleFileUpload(media);

    await projectUpdateMutation.mutateAsync(
      projectUpdateSchema.parse({ ...body, ...mediaBody }),
      {
        onSuccess: (project) => {
          snackbar.enqueueSnackbar(`Updated ${project.title} successfully`);
          handleProjectNavigate(project);
        },
        onError: () =>
          snackbar.enqueueSnackbar({
            message: `Failed to updated ${project.title}`,
            variant: "error",
          }),
      },
    );
  };

  const handleProjectDelete = () =>
    confirm({
      title: `Delete "${project.title}"?`,
      description:
        "This project and its associated data will be permanently deleted.",
      confirmButton: { children: "Delete", color: "error" },
      cancelButton: { color: "primary" },
    }).then((confirmed) => {
      if (confirmed)
        projectDeleteMutation.mutate(undefined, {
          onSuccess: () => {
            snackbar.enqueueSnackbar(`Deleted Project: "${project.title}"`);
            navigate({ to: "/projects" });
          },
          onError: () =>
            snackbar.enqueueSnackbar({
              message: `Error while deleting project: "${project.title}"`,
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
    <Container>
      <Stack sx={{ py: 2 }}>
        <Card>
          <CardHeader
            title={project.title}
            avatar={<ProjectAvatar project={project} asIcon />}
            action={<MenuOptionsIconButton options={options} />}
          />
          <Divider />
          <CardContent>
            <ProjectForm
              defaultValues={{ ...project, media }}
              onSubmit={handleProjectUpdate}
              onCancel={handleBack}
            />
          </CardContent>
        </Card>
      </Stack>
    </Container>
  );
}
