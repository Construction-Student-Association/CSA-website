import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

const ROOT = path.join(process.cwd(), "storage", "company-logos");
const MAX_BYTES = 2 * 1024 * 1024; // 2 MB

const ALLOWED: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function saveCompanyLogo(file: File, companyId: string) {
  const ext = ALLOWED[file.type];
  if (!ext) {
    throw new Error("Logo must be a JPG, PNG, or WebP image.");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("Logo must be 2 MB or smaller.");
  }

  await mkdir(ROOT, { recursive: true });

  const key = `${companyId}/${randomUUID()}.${ext}`;
  const fullPath = path.join(ROOT, key);
  await mkdir(path.dirname(fullPath), { recursive: true });

  const buf = Buffer.from(await file.arrayBuffer());
  await writeFile(fullPath, buf);

  return { objectKey: key };
}

export function logoAbsolutePath(objectKey: string) {
  const resolved = path.resolve(ROOT, objectKey);
  if (!resolved.startsWith(path.resolve(ROOT))) {
    throw new Error("Invalid logo key.");
  }
  return resolved;
}

export async function readCompanyLogo(objectKey: string) {
  return readFile(logoAbsolutePath(objectKey));
}

export function logoContentType(objectKey: string) {
  const ext = path.extname(objectKey).slice(1).toLowerCase();
  if (ext === "jpg" || ext === "jpeg") return "image/jpeg";
  if (ext === "png") return "image/png";
  if (ext === "webp") return "image/webp";
  return "application/octet-stream";
}

