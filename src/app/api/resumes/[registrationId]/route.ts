import { NextResponse } from "next/server";

import {
  requirePaidEmployer,
  resumeListWhere,
  safeDownloadName,
} from "@/server/api/resume-access";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { bufferAsResponseBody } from "@/server/file-storage-backend";
import { readResumePdf } from "@/server/resumes";

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ registrationId: string }> },
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { registrationId } = await ctx.params;

  try {
    const { employer, event, sponsorship } = await requirePaidEmployer(
      db,
      session.user.id,
    );

    const registration = await db.studentRegistration.findFirst({
      where: {
        id: registrationId,
        ...resumeListWhere(event.id, employer.companyId, sponsorship.tier),
      },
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
  } catch (e) {
    const message = e instanceof Error ? e.message : "Download failed";
    const status = message.includes("Pay for") ? 403 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}