"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import Button from "@/app/_components/button";
import { Card, H2, Section } from "@/app/_components/ui";
import { SEEKING_MAJORS } from "@/data/employer-options";
import { api } from "@/trpc/react";

type StudentProfileFormProps = {
  mode: "register" | "edit";
  onDone: () => void;
};

export default function StudentProfileForm({
  mode,
  onDone,
}: StudentProfileFormProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const utils = api.useUtils();

  const [fullName, setFullName] = useState("");
  const [gradYear, setGradYear] = useState(
    () => new Date().getFullYear() + 1,
  );
  const [major, setMajor] = useState<string>(SEEKING_MAJORS[0].value);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [existingResumeName, setExistingResumeName] = useState<string | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [prefilled, setPrefilled] = useState(false);

  const page = api.student.getRegistrationPage.useQuery();

  const complete = api.student.completeRegistration.useMutation({
    onError: (err) => {
      setSubmitting(false);
      setError(err.message);
    },
  });

  const update = api.student.updateRegistration.useMutation({
    onError: (err) => {
      setSubmitting(false);
      setError(err.message);
    },
  });

  useEffect(() => {
    if (!page.data || prefilled) return;
    if (page.data.profile) {
      setFullName(page.data.profile.fullName ?? "");
      if (page.data.profile.gradYear != null) {
        setGradYear(page.data.profile.gradYear);
      }
      if (page.data.profile.major) {
        setMajor(page.data.profile.major);
      }
    }
    if (page.data.registration?.resumeFileName) {
      setExistingResumeName(page.data.registration.resumeFileName);
    }
    setPrefilled(true);
  }, [page.data, prefilled]);

  async function uploadResumeIfNeeded(): Promise<{
    objectKey: string;
    fileName: string;
  } | null> {
    if (!resumeFile) return null;

    const body = new FormData();
    body.set("file", resumeFile);

    const uploadRes = await fetch("/api/resumes/upload", {
      method: "POST",
      body,
    });
    const uploadJson = (await uploadRes.json()) as {
      objectKey?: string;
      fileName?: string;
      error?: string;
    };

    if (!uploadRes.ok || !uploadJson.objectKey || !uploadJson.fileName) {
      throw new Error(uploadJson.error ?? "Resume upload failed.");
    }

    return {
      objectKey: uploadJson.objectKey,
      fileName: uploadJson.fileName,
    };
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const isEdit = mode === "edit";

    if (!isEdit && !resumeFile) {
      setError("Upload your resume (PDF).");
      return;
    }

    setSubmitting(true);

    try {
      const uploaded = await uploadResumeIfNeeded();

      const invalidateAll = async () => {
        await utils.student.getRegistrationPage.invalidate();
        await utils.student.getScheduleBoard.invalidate();
        onDone();
        router.refresh();
      };

      if (isEdit) {
        update.mutate(
          {
            fullName: fullName.trim(),
            gradYear,
            major,
            ...(uploaded
              ? {
                  resumeObjectKey: uploaded.objectKey,
                  resumeFileName: uploaded.fileName,
                }
              : {}),
          },
          { onSuccess: () => void invalidateAll() },
        );
        return;
      }

      if (!uploaded) {
        setSubmitting(false);
        setError("Upload your resume (PDF).");
        return;
      }

      complete.mutate(
        {
          fullName: fullName.trim(),
          gradYear,
          major,
          resumeObjectKey: uploaded.objectKey,
          resumeFileName: uploaded.fileName,
        },
        { onSuccess: () => void invalidateAll() },
      );
    } catch (err) {
      setSubmitting(false);
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (page.isPending) {
    return (
      <Section>
        <Card>Loading…</Card>
      </Section>
    );
  }

  if (page.isError) {
    return (
      <Section>
        <Card>
          <p className="mb-4 text-csa-red">{page.error.message}</p>
          <Button href="/construction-connections/student/login">
            Student login
          </Button>
        </Card>
      </Section>
    );
  }

  const isEdit = mode === "edit";

  return (
    <Section>
      <Card>
        <div className="max-w-lg">
          <H2>Profile &amp; resume</H2>
          <p className="mt-2 text-steel">
            Event: <strong>{page.data?.event.name}</strong>
            {page.data?.email ? (
              <>
                {" "}
                · Signed in as <strong>{page.data.email}</strong>
              </>
            ) : null}
          </p>
          {!isEdit && (
            <p className="mt-2 text-sm text-steel">
              Complete this step, then book up to 7 interview times below.
            </p>
          )}

          <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3">
            <label className="flex flex-col gap-1">
              Full name
              <input
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="rounded border border-steel px-3 py-2"
              />
            </label>

            <label className="flex flex-col gap-1">
              Graduation year
              <input
                type="number"
                required
                min={2000}
                max={2100}
                value={gradYear}
                onChange={(e) => setGradYear(Number(e.target.value))}
                className="rounded border border-steel px-3 py-2"
              />
            </label>

            <label className="flex flex-col gap-1">
              Major
              <select
                required
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                className="rounded border border-steel px-3 py-2"
              >
                {SEEKING_MAJORS.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-steel-dark">
                Resume (PDF, 1 page, max 5 MB)
                {isEdit ? " — leave unchanged unless replacing" : ""}
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf"
                className="sr-only"
                onChange={(e) => {
                  setResumeFile(e.target.files?.[0] ?? null);
                }}
              />
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {resumeFile ? "Change file" : "Choose PDF file"}
                </Button>
                <span className="text-sm text-steel">
                  {resumeFile
                    ? resumeFile.name
                    : existingResumeName
                      ? `Current: ${existingResumeName}`
                      : "No file selected"}
                </span>
              </div>
            </div>

            {error && <p className="text-csa-red">{error}</p>}

            <div className="flex flex-wrap gap-3 pt-2">
              <Button type="submit" disabled={submitting}>
                {submitting
                  ? "Saving…"
                  : isEdit
                    ? "Save changes"
                    : "Save and view employers"}
              </Button>
              {isEdit && (
                <Button type="button" variant="ghost" onClick={onDone}>
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </div>
      </Card>
    </Section>
  );
}