import app from "./app";
import { env } from "./config/environment";
import { checkDbConnection } from "./db";
import { initializeUploadDirs } from "./utils/uploads";

const start = async () => {
  await initializeUploadDirs();
  await checkDbConnection();

  app.listen(env.ADMIN_BE_PORT, env.ADMIN_BE_HOST, () => {
    console.log(
      `Admin Server listening on ${env.ADMIN_BE_HOST}:${env.ADMIN_BE_PORT}`,
    );
  });
};

start().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
