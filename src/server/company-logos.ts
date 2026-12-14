import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

import {
  blobGet,
  blobPut,
  vercelBlobStorageEnabled,
} from "@/server/file-storage-backend";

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

  const buf = Buffer.from(await file.arrayBuffer());
  const key = `${companyId}/${randomUUID()}.${ext}`;

  if (vercelBlobStorageEnabled()) {
    const pathname = await blobPut(`company-logos/${key}`, buf, file.type);
    return { objectKey: pathname };
  }

  await mkdir(ROOT, { recursive: true });
  const fullPath = path.join(ROOT, key);
  await mkdir(path.dirname(fullPath), { recursive: true });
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
  if (vercelBlobStorageEnabled() || objectKey.startsWith("company-logos/")) {
    return blobGet(objectKey);
  }
  return readFile(logoAbsolutePath(objectKey));
}

export function logoContentType(objectKey: string) {
  const base = objectKey.split("/").pop() ?? objectKey;
  const ext = path.extname(base).slice(1).toLowerCase();
  if (ext === "jpg" || ext === "jpeg") return "image/jpeg";
  if (ext === "png") return "image/png";
  if (ext === "webp") return "image/webp";
  return "application/octet-stream";
}