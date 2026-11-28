import path from "path";
import { env } from "../config/environment";

export const UPLOAD_DIR = env.UPLOAD_DIR;
export const UPLOAD_THUMBNAIL_DIR = path.join(UPLOAD_DIR, "thumbnails");

export const UPLOAD_URL = "/uploads";
export const UPLOAD_THUMBNAIL_URL = `${UPLOAD_URL}/thumbnails`;
