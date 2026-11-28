import fs from "node:fs/promises";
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
