import { Router, type Response, type Request } from "express";
import { getProjects, getProjectsCount, getProject } from "../queries/projects";
import { HttpError } from "../utils/errors";
import { idSchema } from "../schemas/basic";
import {
  projectListRequestParamsSchema,
  projectListResponseSchema,
} from "../schemas/projects";

const publicRouter = Router();

publicRouter.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

publicRouter.get("/projects", async (req: Request, res: Response) => {
  const params = projectListRequestParamsSchema.parse(req.query);

  const [results, total] = await Promise.all([
    getProjects(params),
    getProjectsCount(params),
  ]);

  res.json(
    projectListResponseSchema.parse({
      page: params.page,
      limit: params.limit,
      total,
      results,
    }),
  );
});

publicRouter.get("/projects/:id", async (req: Request, res: Response) => {
  const projectId = idSchema.parse(req.params.id);

  const project = await getProject(projectId);
  if (!project) throw new HttpError(404, "Project not found");

  res.status(200).json(project);
});

export default publicRouter;
