import path from "path";
import { Router, type Response, type Request } from "express";
import { uploadFile } from "../../middleware/uploads";
import { HttpError } from "../../utils/errors";
import {
  cleanupFiles,
  generateThumbnail,
  getThumbnailFilename,
} from "../../utils/uploads";
import { filenameSchema } from "../../schemas/basic";
import { uploadResponseSchema } from "../../schemas/uploads";
import { UPLOAD_DIRS, UPLOAD_URLS } from "../../constants/uploads";

const adminUploadsRouter = Router();

adminUploadsRouter.post(
  "/",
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

adminUploadsRouter.delete("/:filename", async (req: Request, res: Response) => {
  const filename = filenameSchema.parse(req.params.filename);

  const filePath = path.join(UPLOAD_DIRS.uploads, filename);
  const thumbnailFilePath = path.join(
    UPLOAD_DIRS.thumbnails,
    getThumbnailFilename(filename),
  );

  await cleanupFiles(filePath, thumbnailFilePath);

  return res.status(204).send();
});

export default adminUploadsRouter;
