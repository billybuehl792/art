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
      publicApi.get<ProjectListResponse>("/projects", body),
    post: (body: ProjectCreate) => adminApi.post<Project>("/projects", body),
    project: (id: Project["id"]) => ({
      get: () => publicApi.get<Project>(`/projects/${id}`),
      patch: (body: ProjectUpdate) =>
        adminApi.patch<Project>(`/projects/${id}`, body),
      delete: () => adminApi.delete<void>(`/projects/${id}`),
    }),
    reorder: {
      patch: (body: ProjectListReorder) =>
        adminApi.patch<void>("/projects/reorder", body),
    },
  },
};
