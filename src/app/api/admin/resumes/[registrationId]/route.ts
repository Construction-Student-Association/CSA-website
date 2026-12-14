import { NextResponse } from "next/server";

import { requireAdminSession } from "@/server/api/admin-auth";
import { getOrCreateEvent } from "@/server/api/event";
import { safeDownloadName } from "@/server/api/resume-access";
import { db } from "@/server/db";
import { bufferAsResponseBody } from "@/server/file-storage-backend";
import { readResumePdf } from "@/server/resumes";

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ registrationId: string }> },
) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { registrationId } = await ctx.params;
  const event = await getOrCreateEvent(db);

  const registration = await db.studentRegistration.findFirst({
    where: { id: registrationId, eventId: event.id },
    include: { student: true },
  });

  if (!registration?.resumeObjectKey) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const bytes = await readResumePdf(registration.resumeObjectKey);
  const filename = safeDownloadName(
    registration.student.fullName,
    registration.id,
  );

  return new NextResponse(bufferAsResponseBody(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}