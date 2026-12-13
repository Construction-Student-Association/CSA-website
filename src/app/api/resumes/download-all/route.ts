import JSZip from "jszip";
import { NextResponse } from "next/server";

import {
  requirePaidEmployer,
  resumeListWhere,
  safeDownloadName,
} from "@/server/api/resume-access";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { readResumePdf } from "@/server/resumes";

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { employer, event, sponsorship } = await requirePaidEmployer(
      db,
      session.user.id,
    );

    const tableParam = new URL(req.url).searchParams.get("table");
    const parsed = tableParam ? Number.parseInt(tableParam, 10) : undefined;
    const tableNumber =
      parsed != null && Number.isFinite(parsed) && parsed >= 1
        ? parsed
        : undefined;

    const rows = await db.studentRegistration.findMany({
      where: resumeListWhere(
        event.id,
        employer.companyId,
        sponsorship.tier,
        tableNumber,
      ),
      include: { student: true },
      orderBy: { createdAt: "asc" },
    });

    if (rows.length === 0) {
      return NextResponse.json(
        { error: "No resumes available." },
        { status: 404 },
      );
    }

    const zip = new JSZip();
    for (const row of rows) {
      if (!row.resumeObjectKey) continue;
      const bytes = await readResumePdf(row.resumeObjectKey);
      zip.file(safeDownloadName(row.student.fullName, row.id), bytes);
    }

    const out = await zip.generateAsync({ type: "nodebuffer" });

    const filename =
      tableNumber != null
        ? `construction-connections-table-${tableNumber}-resumes.zip`
        : "construction-connections-resumes.zip";

    return new NextResponse(new Uint8Array(out), {
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Download failed";
    const status = message.includes("Pay for") ? 403 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}