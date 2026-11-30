import { Router } from "express";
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

adminProjectsRouter.post("/", async (req, res) => {
  const body = projectCreateSchema.parse(req.body);
  const project = await createProject(body);
  res.status(201).json(project);
});

adminProjectsRouter.patch("/reorder", async (req, res) => {
  const body = projectListReorderSchema.parse(req.body);
  await reorderProject(body);
  res.sendStatus(204);
});

adminProjectsRouter.patch("/:id", async (req, res) => {
  const projectId = idSchema.parse(req.params.id);
  const body = projectUpdateSchema.parse(req.body);
  const project = await updateProject(projectId, body);
  res.status(200).json(project);
});

adminProjectsRouter.delete("/:id", async (req, res) => {
  const id = idSchema.parse(req.params.id);
  await deleteProject(id);
  res.sendStatus(204);
});

export default adminProjectsRouter;
