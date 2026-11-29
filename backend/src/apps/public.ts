import express from "express";
import cors from "cors";
import publicRouter from "../routes/public";
import { errorHandler } from "../utils/errors";
import { UPLOAD_DIRS } from "../constants/uploads";

const publicApp = express();

publicApp.use(cors());
publicApp.use(express.json());

publicApp.use("/api", publicRouter);
publicApp.use("/uploads", express.static(UPLOAD_DIRS.uploads));

publicApp.use(errorHandler);

export default publicApp;
