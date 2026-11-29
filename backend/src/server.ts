import pool from "./db";
import { initializeUploadDirs } from "./utils/uploads";
import { checkDbConnection } from "./utils/db";
import publicApp from "./apps/public";
import adminApp from "./apps/admin";
import { env } from "./config/environment";
import { serverOptionsSchema } from "./schemas/basic";
import { colorOutput, statusOutput } from "./utils/cli";
import type { ServerOptions } from "./types/basic";

const start = async ({ mode }: ServerOptions) => {
  await initializeUploadDirs();
  await checkDbConnection();

  if (mode === "all" || mode === "public")
    publicApp.listen(env.BE_PORT, env.BE_HOST, () => {
      console.log(
        statusOutput(
          `Public Server: ${colorOutput(`http://${env.BE_HOST}:${env.BE_PORT}`, "info")}`,
          "success",
        ),
      );
    });

  if (mode === "all" || mode === "admin")
    adminApp.listen(env.ADMIN_BE_PORT, env.ADMIN_BE_HOST, () => {
      console.log(
        statusOutput(
          `Admin Server: ${colorOutput(`http://${env.ADMIN_BE_HOST}:${env.ADMIN_BE_PORT}`, "info")}`,
          "success",
        ),
      );
    });
};

const modeIndex = process.argv.indexOf("--mode");
const mode = modeIndex !== -1 ? process.argv[modeIndex + 1] : undefined;
const options = serverOptionsSchema.parse({ mode });

start(options).catch(async (error) => {
  console.error(error, statusOutput("Failed to start server(s)", "error"));
  try {
    await pool.end();
  } catch (e) {
    console.error(statusOutput("Failed to end pool connection", "error"));
  }
  process.exit(1);
});
