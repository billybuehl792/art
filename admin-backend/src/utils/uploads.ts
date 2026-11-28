import fs from "node:fs/promises";
import path from "path";
import sharp from "sharp";
import { UPLOAD_DIR, UPLOAD_THUMBNAIL_DIR } from "../constants/uploads";

export const initializeUploadDirs = async () => {
  await Promise.all([
    fs.mkdir(UPLOAD_DIR, { recursive: true }),
    fs.mkdir(UPLOAD_THUMBNAIL_DIR, { recursive: true }),
  ]);

  console.log("Initialized uploads dirs:", UPLOAD_DIR, UPLOAD_THUMBNAIL_DIR);
};

export const getThumbnailFilename = (filename: string) => {
  return `thumbnail-${filename}`;
};

export const generateThumbnail = async (
  file: Express.Multer.File,
  dir: string,
) => {
  const thumbnailFilename = getThumbnailFilename(file.filename);
  const thumbnailPath = path.join(dir, thumbnailFilename);

  await sharp(file.path)
    .resize({ width: 600, withoutEnlargement: true })
    .jpeg({ quality: 80 })
    .toFile(thumbnailPath);

  return {
    filename: thumbnailFilename,
    path: thumbnailPath,
  };
};

export const cleanupFiles = async (...filePaths: (string | undefined)[]) => {
  await Promise.all(
    filePaths
      .filter((filePath): filePath is string => Boolean(filePath))
      .map(async (filePath) => {
        try {
          await fs.unlink(filePath);
        } catch (error) {
          // Ignore files that don't exist; log other failures.
          if ((error as NodeJS.ErrnoException).code !== "ENOENT")
            console.error(`Failed to delete file ${filePath}:`, error);
        }
      }),
  );
};
