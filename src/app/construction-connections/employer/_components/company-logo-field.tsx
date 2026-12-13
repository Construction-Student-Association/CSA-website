"use client";

import { useRef, useState } from "react";

import { companyLogoUrl } from "@/lib/company-website";

const fieldClass = "rounded border border-steel px-3 py-2";
const helpClass = "text-sm text-steel";

type Props = {
  logoObjectKey: string | null;
  companyId?: string | null;
  onUploaded: (objectKey: string) => void;
  required?: boolean;
};

export default function CompanyLogoField({
  logoObjectKey,
  companyId,
  onUploaded,
  required = true,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const savedPreview =
    companyId && logoObjectKey ? companyLogoUrl(companyId) : null;
  const shown = previewUrl ?? savedPreview;

  async function onFileChange(file: File | null) {
    setError(null);
    if (!file) return;

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(URL.createObjectURL(file));
    setUploading(true);

    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/company-logos/upload", {
        method: "POST",
        body,
      });
      const json = (await res.json()) as {
        objectKey?: string;
        error?: string;
      };
      if (!res.ok || !json.objectKey) {
        throw new Error(json.error ?? "Logo upload failed.");
      }
      onUploaded(json.objectKey);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Logo upload failed.");
      onUploaded("");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="flex flex-col gap-1 text-sm font-semibold">
        Company logo
        <span className={`${helpClass} font-normal`}>
          JPG, PNG, or WebP · max 2 MB. Fills the sponsor card edge-to-edge.
        </span>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          required={required && !logoObjectKey}
          className={fieldClass}
          onChange={(e) => void onFileChange(e.target.files?.[0] ?? null)}
        />
      </label>
      {uploading && <p className="text-sm text-steel">Uploading logo…</p>}
      {error && <p className="text-sm text-csa-red">{error}</p>}
      {shown && (
        <div className="flex h-28 w-40 items-center justify-center rounded border border-line bg-mist p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={shown}
            alt="Company logo preview"
            className="max-h-full max-w-full object-contain"
          />
        </div>
      )}
    </div>
  );
}
