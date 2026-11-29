import express from "express";
import cors from "cors";
import adminRouter from "../routes/admin";
import { errorHandler } from "../utils/errors";
import { basicAuth } from "../middleware/auth";

const adminApp = express();

adminApp.use(cors());
adminApp.use(express.json());
adminApp.use(basicAuth);

adminApp.use("/admin/api", adminRouter);
adminApp.use(errorHandler);

export default adminApp;
