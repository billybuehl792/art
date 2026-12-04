import publicApi from "@/api/publicApi";
import adminApi from "@/api/adminApi";
import type {
  Project,
  ProjectCreate,
  ProjectUpdate,
  ProjectListRequest,
  ProjectListResponse,
  ProjectListReorder,
} from "@/types/projects";

export const projectEndpoints = {
  projects: {
    get: (body?: ProjectListRequest) =>
      publicApi
        .get<ProjectListResponse>("/projects", body)
        .then((res) => res.data),
    post: (body: ProjectCreate) =>
      adminApi.post<Project>("/projects", body).then((res) => res.data),
    project: (id: Project["id"]) => ({
      get: () =>
        publicApi.get<Project>(`/projects/${id}`).then((res) => res.data),
      patch: (body: ProjectUpdate) =>
        adminApi
          .patch<Project>(`/projects/${id}`, body)
          .then((res) => res.data),
      delete: () =>
        adminApi.delete<void>(`/projects/${id}`).then((res) => res.data),
    }),
    reorder: {
      patch: (body: ProjectListReorder) =>
        adminApi.patch<void>("/projects/reorder", body).then((res) => res.data),
    },
  },
};
