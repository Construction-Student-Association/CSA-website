import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

import {
  blobGet,
  blobPut,
  vercelBlobStorageEnabled,
} from "@/server/file-storage-backend";

const ROOT = path.join(process.cwd(), "storage", "resumes");
const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export async function saveResumePdf(file: File, userId: string) {
  if (file.type !== "application/pdf") {
    throw new Error("Resume must be a PDF.");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("Resume must be 5 MB or smaller.");
  }

  const buf = Buffer.from(await file.arrayBuffer());
  const key = `${userId}/${randomUUID()}.pdf`;

  if (vercelBlobStorageEnabled()) {
    const pathname = await blobPut(
      `resumes/${key}`,
      buf,
      "application/pdf",
    );
    return {
      objectKey: pathname,
      fileName: file.name.replace(/[^\w.\- ()]/g, "_").slice(0, 180),
    };
  }

  await mkdir(ROOT, { recursive: true });
  const fullPath = path.join(ROOT, key);
  await mkdir(path.dirname(fullPath), { recursive: true });
  await writeFile(fullPath, buf);

  return {
    objectKey: key,
    fileName: file.name.replace(/[^\w.\- ()]/g, "_").slice(0, 180),
  };
}

export function resumeAbsolutePath(objectKey: string) {
  const resolved = path.resolve(ROOT, objectKey);
  if (!resolved.startsWith(path.resolve(ROOT))) {
    throw new Error("Invalid resume key.");
  }
  return resolved;
}

export async function readResumePdf(objectKey: string) {
  if (vercelBlobStorageEnabled() || objectKey.startsWith("resumes/")) {
    return blobGet(objectKey);
  }
  return readFile(resumeAbsolutePath(objectKey));
}