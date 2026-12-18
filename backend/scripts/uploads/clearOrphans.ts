import { pathToFileURL } from "node:url";
import path from "node:path";
import { readdir, unlink } from "node:fs/promises";
import pool from "../../src/db";
import { getProjects } from "../../src/queries/projects";
import { colorOutput, statusOutput, treeOutput } from "../../src/utils/cli";
import { projectListRequestParamsSchema } from "../../src/schemas/projects";
import { UPLOAD_DIRS } from "../../src/constants/uploads";

const getOrphanedUploads = async () => {
  const projects = await getProjects(projectListRequestParamsSchema.parse({}));

  const referenced = new Set<string>();
  for (const project of projects) {
    const mediaFile = project.mediaUrl
      ? path.join(UPLOAD_DIRS.uploads, path.basename(project.mediaUrl))
      : null;
    const thumbnailFile = project.thumbnailUrl
      ? path.join(UPLOAD_DIRS.thumbnails, path.basename(project.thumbnailUrl))
      : null;

    if (mediaFile) referenced.add(mediaFile);
    if (thumbnailFile) referenced.add(thumbnailFile);
  }

  const thumbnailFiles: string[] = [];
  const uploadFiles: string[] = [];

  for (const dir of [UPLOAD_DIRS.uploads, UPLOAD_DIRS.thumbnails]) {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile()) continue;
      const filePath = path.join(dir, path.basename(entry.name));
      if (dir === UPLOAD_DIRS.thumbnails) thumbnailFiles.push(filePath);
      else uploadFiles.push(filePath);
    }
  }

  const orphanedUploads = uploadFiles.filter((file) => !referenced.has(file));
  const orphanedThumbnails = thumbnailFiles.filter(
    (file) => !referenced.has(file),
  );

  return {
    uploads: orphanedUploads,
    thumbnails: orphanedThumbnails,
  };
};

const deleteFiles = async (files: string[]) => {
  const success: string[] = [];
  const failure: string[] = [];

  for (const file of files) {
    try {
      await unlink(file);
      success.push(file);
    } catch (_) {
      failure.push(file);
    }
  }

  return { success, failure };
};

const main = async () => {
  try {
    const orphaned = await getOrphanedUploads();

    if (process.argv.includes("--delete")) {
      const uploadsDeleted = await deleteFiles(orphaned.uploads);
      const thumbnailsDeleted = await deleteFiles(orphaned.thumbnails);

      console.log(
        `Deleted ${uploadsDeleted.success.length} of ${orphaned.uploads.length} Uploads`,
      );
      console.log(
        treeOutput(
          uploadsDeleted.success.map((v) => colorOutput(v, "success")),
        ),
      );

      console.log(
        `Deleted ${thumbnailsDeleted.success.length} of ${orphaned.thumbnails.length} Thumbnails`,
      );
      console.log(
        treeOutput(
          thumbnailsDeleted.success.map((v) => colorOutput(v, "success")),
        ),
      );
    } else {
      console.log(
        `${statusOutput(`Orphaned Uploads (${orphaned.uploads.length}):`, "warning")}\n${treeOutput(
          orphaned.uploads.map((v) => colorOutput(v, "info")),
        )}`,
      );
      console.log(
        `${statusOutput(`Orphaned Thumbnails (${orphaned.thumbnails.length}):`, "warning")}\n${treeOutput(
          orphaned.thumbnails.map((v) => colorOutput(v, "info")),
        )}`,
      );
    }
  } catch (error) {
    console.error(error);
    console.error(statusOutput("Failed to delete unlinked uploads", "error"));
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
};

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
