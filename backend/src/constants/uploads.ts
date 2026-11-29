import path from "path";
import { env } from "../config/environment";

export const UPLOAD_DIRS = {
  uploads: env.UPLOAD_DIR,
  thumbnails: path.join(env.UPLOAD_DIR, "thumbnails"),
};

export const UPLOAD_URLS = {
  uploads: "/uploads",
  thumbnails: path.posix.join("/uploads", "thumbnails"),
};

export const UPLOAD_CONFIG = {
  maxFileSize: 500 * 1024 * 1024, // 500 MB
  allowedFileTypes: [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
    "video/mp4",
    "video/webm",
    "video/quicktime",
  ],
};
