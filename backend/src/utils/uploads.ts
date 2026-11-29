import fs from "node:fs/promises";
import path from "path";
import sharp from "sharp";
import { treeOutput, statusOutput, colorOutput } from "./cli";
import { UPLOAD_DIRS } from "../constants/uploads";

export const initializeUploadDirs = async () => {
  const dirs = [UPLOAD_DIRS.uploads, UPLOAD_DIRS.thumbnails];
  await Promise.all(dirs.map((dir) => fs.mkdir(dir, { recursive: true })));

  console.log(
    `${statusOutput("Initialized upload dirs:", "success")}\n${treeOutput(dirs.map((v) => colorOutput(v, "info")))}`,
  );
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
            console.error(
              statusOutput(`Failed to delete file ${filePath}:`, "error"),
              error,
            );
        }
      }),
  );
};
