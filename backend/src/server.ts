import app from "./app";
import { env } from "./config/environment";
import { checkDbConnection } from "./db";
import { initializeUploadDirs } from "./utils/uploads";

const start = async () => {
  await initializeUploadDirs();
  await checkDbConnection();

  app.listen(env.BE_PORT, env.BE_HOST, () => {
    console.log(`Server listening on ${env.BE_HOST}:${env.BE_PORT}`);
  });
};

start().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
