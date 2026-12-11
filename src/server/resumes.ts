import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

const ROOT = path.join(process.cwd(), "storage", "resumes");
const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export async function saveResumePdf(file: File, userId: string) {
  if (file.type !== "application/pdf") {
    throw new Error("Resume must be a PDF.");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("Resume must be 5 MB or smaller.");
  }

  await mkdir(ROOT, { recursive: true });

  const key = `${userId}/${randomUUID()}.pdf`;
  const fullPath = path.join(ROOT, key);
  await mkdir(path.dirname(fullPath), { recursive: true });

  const buf = Buffer.from(await file.arrayBuffer());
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
  return readFile(resumeAbsolutePath(objectKey));
}