import path from "path";
import { Router, type Response, type Request } from "express";
import { uploadFile } from "../middleware/uploads";
import { HttpError } from "../utils/errors";
import {
  cleanupFiles,
  generateThumbnail,
  getThumbnailFilename,
} from "../utils/uploads";
import { filenameSchema, idSchema } from "../schemas/basic";
import { uploadResponseSchema } from "../schemas/uploads";
import { UPLOAD_DIRS, UPLOAD_URLS } from "../constants/uploads";
import {
  projectCreateSchema,
  projectUpdateSchema,
  projectListReorderSchema,
} from "../schemas/projects";
import {
  createProject,
  updateProject,
  deleteProject,
  reorderProject,
} from "../queries/projects";

const adminRouter = Router();

adminRouter.get("/", async (req: Request, res: Response) => {
  return res.json({ status: "ok" });
});

/** Projects */

adminRouter.post("/projects", async (req: Request, res: Response) => {
  const body = projectCreateSchema.parse(req.body);
  const project = await createProject(body);
  return res.status(201).json(project);
});

adminRouter.patch("/projects/reorder", async (req: Request, res: Response) => {
  const body = projectListReorderSchema.parse(req.body);
  await reorderProject(body);
  return res.sendStatus(204);
});

adminRouter.patch("/projects/:id", async (req: Request, res: Response) => {
  const projectId = idSchema.parse(req.params.id);
  const body = projectUpdateSchema.parse(req.body);
  const project = await updateProject(projectId, body);
  return res.status(200).json(project);
});

adminRouter.delete("/projects/:id", async (req: Request, res: Response) => {
  const id = idSchema.parse(req.params.id);
  await deleteProject(id);
  return res.sendStatus(204);
});

/** Uploads */

adminRouter.post(
  "/uploads",
  uploadFile.single("file"),
  async (req: Request, res: Response) => {
    if (!req.file) throw new HttpError(400, "No file uploaded");

    const thumbnail = await generateThumbnail(req.file, UPLOAD_DIRS.thumbnails);

    const mediaType = req.file?.mimetype;
    const mediaUrl = req.file
      ? path.join(UPLOAD_URLS.uploads, req.file.filename)
      : undefined;
    const thumbnailUrl = thumbnail
      ? path.join(UPLOAD_URLS.thumbnails, thumbnail.filename)
      : undefined;

    const response = uploadResponseSchema.parse({
      mediaType,
      mediaUrl,
      thumbnailUrl,
    });

    return res.status(200).json(response);
  },
);

adminRouter.delete(
  "/uploads/:filename",
  async (req: Request, res: Response) => {
    const filename = filenameSchema.parse(req.params.filename);

    const filePath = path.join(UPLOAD_DIRS.uploads, filename);
    const thumbnailFilePath = path.join(
      UPLOAD_DIRS.thumbnails,
      getThumbnailFilename(filename),
    );

    await cleanupFiles(filePath, thumbnailFilePath);

    return res.status(204).send();
  },
);

export default adminRouter;
