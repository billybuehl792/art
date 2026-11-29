import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import pool from "../../src/db";
import { env } from "../../src/config/environment";
import { deleteAllProjects } from "../../src/queries/projects";
import { colorOutput, statusOutput, treeOutput } from "../../src/utils/cli";
import { UPLOAD_DIRS } from "../../src/constants/uploads";

const clearDirectory = async (dir: string) => {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = entries.filter(
    (entry) => entry.isFile() || entry.isSymbolicLink(),
  );

  await Promise.all(files.map((file) => fs.unlink(path.join(dir, file.name))));

  return [dir, files.length];
};

const main = async () => {
  if (env.NODE_ENV === "production")
    throw new Error("Refusing to clear production data.");

  const dirs = [UPLOAD_DIRS.uploads, UPLOAD_DIRS.thumbnails];
  const deleted = await Promise.all(dirs.map(clearDirectory));

  const tree = treeOutput(
    deleted.map(
      ([dir, count]) =>
        `${colorOutput(dir, "info")}: ${colorOutput(count, "warning")}`,
    ),
  );

  console.log(`${statusOutput("Cleared Directories", "success")}\n${tree}`);

  await deleteAllProjects();

  console.log(statusOutput("Project table truncated", "success"));
};

if (import.meta.url === pathToFileURL(process.argv[1]).href)
  main()
    .catch((error) => {
      console.error(error);
      console.error(statusOutput("Failed to clear seed data", "error"));
      process.exitCode = 1;
    })
    .finally(async () => {
      await pool.end();
    });
