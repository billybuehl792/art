import api from "@/api/publicApi";
import type {
  Project,
  ProjectListRequest,
  ProjectListResponse,
} from "@/types/projects";

export const projectEndpoints = {
  projects: {
    get: (body?: ProjectListRequest) =>
      api.get<ProjectListResponse>("/projects", body).then((res) => res.data),
    project: (id: Project["id"]) => ({
      get: () => api.get<Project>(`/projects/${id}`).then((res) => res.data),
    }),
  },
};
