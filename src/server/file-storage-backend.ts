import "server-only";

import { get, put } from "@vercel/blob";

/** Vercel serverless has no persistent writable disk; use Blob when deployed or token is set. */
export function vercelBlobStorageEnabled() {
  if (process.env.FORCE_LOCAL_FILE_STORAGE === "1") return false;
  if (process.env.BLOB_READ_WRITE_TOKEN) return true;
  if (process.env.BLOB_STORE_ID && process.env.VERCEL_OIDC_TOKEN) return true;
  return process.env.VERCEL === "1";
}

async function streamToBuffer(stream: ReadableStream<Uint8Array>) {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) chunks.push(value);
  }
  return Buffer.concat(chunks);
}

export async function blobPut(
  pathname: string,
  body: Buffer,
  contentType: string,
) {
  try {
    const blob = await put(pathname, body, {
      access: "private",
      contentType,
      addRandomSuffix: false,
    });
    return blob.pathname;
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    throw new Error(
      `Cloud file storage is not configured (${detail}). In Vercel, create a Blob store under Storage and connect it to this project.`,
    );
  }
}

export function bufferAsResponseBody(buf: Buffer): Blob {
  return new Blob([Uint8Array.from(buf)]);
}

export async function blobGet(pathname: string): Promise<Buffer> {
  const result = await get(pathname, { access: "private", useCache: false });
  if (result?.statusCode !== 200 || !result.stream) {
    throw new Error("Blob not found");
  }
  return streamToBuffer(result.stream);
}