import { Router } from "express";
import {
  getProjects,
  getProjectsCount,
  getProject,
} from "../../queries/projects";
import { HttpError } from "../../utils/errors";
import { idSchema } from "../../schemas/basic";
import {
  projectListRequestParamsSchema,
  projectListResponseSchema,
} from "../../schemas/projects";

const publicProjectsRouter = Router();

publicProjectsRouter.get("/", async (req, res) => {
  const params = projectListRequestParamsSchema.parse(req.query);
  const { page, limit } = params;

  const [results, total] = await Promise.all([
    getProjects(params),
    getProjectsCount(params),
  ]);

  res.json(projectListResponseSchema.parse({ page, limit, total, results }));
});

publicProjectsRouter.get("/:id", async (req, res) => {
  const projectId = idSchema.parse(req.params.id);

  const project = await getProject(projectId);
  if (!project) throw new HttpError(404, "Project not found");

  res.json(project);
});

export default publicProjectsRouter;
