import path from "path";
import multer from "multer";
import { UnsupportedFileTypeError } from "../utils/errors";
import { UPLOAD_CONFIG, UPLOAD_DIRS } from "../constants/uploads";

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOAD_DIRS.uploads);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${crypto.randomUUID()}${ext}`);
  },
});

export const uploadFile = multer({
  storage,
  limits: { fileSize: UPLOAD_CONFIG.maxFileSize },
  fileFilter: (_req, file, cb) => {
    if (!UPLOAD_CONFIG.allowedFileTypes.includes(file.mimetype))
      return cb(new UnsupportedFileTypeError());
    cb(null, true);
  },
});
