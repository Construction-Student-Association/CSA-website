import { NextResponse } from "next/server";

import {
  fetchAllStudentResumesForEvent,
} from "@/server/api/admin-export-data";
import { requireAdminSession } from "@/server/api/admin-auth";
import { buildResumesZipBuffer } from "@/server/api/admin-resume-zip";
import { db } from "@/server/db";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await fetchAllStudentResumesForEvent(db);
  if (rows.length === 0) {
    return NextResponse.json(
      { error: "No resumes available." },
      { status: 404 },
    );
  }

  const out = await buildResumesZipBuffer(rows);

  return new NextResponse(new Uint8Array(out), {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition":
        'attachment; filename="construction-connections-student-resumes.zip"',
    },
  });
}