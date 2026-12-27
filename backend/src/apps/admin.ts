import express from "express";
import cors from "cors";
import sessionMiddleware from "../middleware/sessions";
import { errorHandler } from "../utils/errors";
import authRouter from "../routes/admin/auth";
import requireAuth from "../middleware/requireAuth";
import adminProjectsRouter from "../routes/admin/projects";
import adminUploadsRouter from "../routes/admin/uploads";
import { env } from "../config/environment";

const adminApp = express();

adminApp.use(
  cors({ origin: `http://localhost:${env.ADMIN_FE_PORT}`, credentials: true }),
);
adminApp.use(express.json());
adminApp.use(sessionMiddleware);

adminApp.get("/admin/api/health", (_, res) => res.json({ status: "ok" }));

adminApp.use("/admin/api/auth", authRouter);

adminApp.use(requireAuth);

adminApp.use("/admin/api/projects", adminProjectsRouter);
adminApp.use("/admin/api/uploads", adminUploadsRouter);

adminApp.use(errorHandler);

export default adminApp;
