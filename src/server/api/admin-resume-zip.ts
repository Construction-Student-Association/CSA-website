import JSZip from "jszip";

import { safeDownloadName } from "@/server/api/resume-access";
import { readResumePdf } from "@/server/resumes";

type ResumeRow = {
  id: string;
  resumeObjectKey: string | null;
  student: { fullName: string };
};

export async function buildResumesZipBuffer(rows: ResumeRow[]) {
  const zip = new JSZip();
  for (const row of rows) {
    if (!row.resumeObjectKey) continue;
    const bytes = await readResumePdf(row.resumeObjectKey);
    zip.file(safeDownloadName(row.student.fullName, row.id), bytes);
  }

  return zip.generateAsync({ type: "nodebuffer" });
}