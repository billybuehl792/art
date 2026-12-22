import { pathToFileURL } from "node:url";
import path from "node:path";
import { readdir, unlink } from "node:fs/promises";
import pool from "../../src/db";
import { getProjects } from "../../src/queries/projects";
import { statusOutput, treeOutput } from "../../src/utils/cli";
import { projectListRequestParamsSchema } from "../../src/schemas/projects";
import { UPLOAD_DIRS } from "../../src/constants/uploads";

const getOrphanedUploads = async () => {
  const projects = await getProjects(projectListRequestParamsSchema.parse({}));
  const files = await getDirFiles(UPLOAD_DIRS.uploads);

  const referenced = new Set<string>();
  for (const project of projects) {
    for (const url of [project.mediaUrl, project.thumbnailUrl]) {
      if (url) {
        const filePath = path.resolve(
          UPLOAD_DIRS.uploads,
          url.replace(/^\/uploads\/?/, ""),
        );
        if (isFileWithinDir(UPLOAD_DIRS.uploads, filePath))
          referenced.add(filePath);
      }
    }
  }

  return files.filter((file) => !referenced.has(file));
};

const getDirFiles = async (dir: string) => {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, path.basename(entry.name));
    if (entry.isDirectory()) files.push(...(await getDirFiles(fullPath)));
    if (!entry.isFile()) continue;
    files.push(fullPath);
  }

  return files;
};

const isFileWithinDir = (dir: string, pathname: string) => {
  const relative = path.relative(dir, pathname);
  return (
    relative !== "" && !relative.startsWith("..") && !path.isAbsolute(relative)
  );
};

const deleteFiles = async (files: string[], commit = false) => {
  const success: string[] = [];
  const failure: string[] = [];

  for (const file of files) {
    try {
      if (!isFileWithinDir(UPLOAD_DIRS.uploads, file))
        throw new Error("File outside of uploads dir");

      if (commit) await unlink(file);
      success.push(file);
    } catch (_) {
      failure.push(file);
    }
  }

  return { success, failure };
};

const main = async () => {
  try {
    const commit = process.argv.includes("--delete");

    const orphaned = await getOrphanedUploads();
    const deleted = await deleteFiles(orphaned, commit);

    const success = deleted.success.map((v) => statusOutput(v, "success"));
    const failure = deleted.failure.map((v) => statusOutput(v, "error"));
    const outputTree = treeOutput([...failure, ...success]);
    const outputTitle = statusOutput(
      `${commit ? "Deleted" : "Discovered"} Orphans (${success.length}/${orphaned.length}):`,
      "info",
    );

    console.log(`${outputTitle}\n${outputTree}`);
  } catch (error) {
    console.error(error);
    console.error(statusOutput("Failed to delete unlinked uploads", "error"));
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
