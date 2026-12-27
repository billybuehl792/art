import express from "express";
import cors from "cors";
import publicProjectsRouter from "../routes/public/projects";
import { errorHandler } from "../utils/errors";
import { UPLOAD_DIRS } from "../constants/uploads";

const publicApp = express();

publicApp.use(cors());
publicApp.use(express.json());

publicApp.get("/api/health", (_, res) => res.json({ status: "ok" }));

publicApp.use("/api/projects", publicProjectsRouter);
publicApp.use("/uploads", express.static(UPLOAD_DIRS.uploads));

publicApp.use(errorHandler);

export default publicApp;
