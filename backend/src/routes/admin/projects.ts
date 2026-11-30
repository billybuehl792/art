import { Router, type Response, type Request } from "express";
import { idSchema } from "../../schemas/basic";
import {
  projectCreateSchema,
  projectUpdateSchema,
  projectListReorderSchema,
} from "../../schemas/projects";
import {
  createProject,
  updateProject,
  deleteProject,
  reorderProject,
} from "../../queries/projects";

const adminProjectsRouter = Router();

adminProjectsRouter.post("/", async (req: Request, res: Response) => {
  const body = projectCreateSchema.parse(req.body);
  const project = await createProject(body);
  return res.status(201).json(project);
});

adminProjectsRouter.patch("/reorder", async (req: Request, res: Response) => {
  const body = projectListReorderSchema.parse(req.body);
  await reorderProject(body);
  return res.sendStatus(204);
});

adminProjectsRouter.patch("/:id", async (req: Request, res: Response) => {
  const projectId = idSchema.parse(req.params.id);
  const body = projectUpdateSchema.parse(req.body);
  const project = await updateProject(projectId, body);
  return res.status(200).json(project);
});

adminProjectsRouter.delete("/:id", async (req: Request, res: Response) => {
  const id = idSchema.parse(req.params.id);
  await deleteProject(id);
  return res.sendStatus(204);
});

export default adminProjectsRouter;
