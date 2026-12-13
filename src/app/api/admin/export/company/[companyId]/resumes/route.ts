import { NextResponse } from "next/server";

import { fetchCompanyStudentResumes } from "@/server/api/admin-export-data";
import { requireAdminSession } from "@/server/api/admin-auth";
import { buildResumesZipBuffer } from "@/server/api/admin-resume-zip";
import { db } from "@/server/db";

export async function GET(
  req: Request,
  ctx: { params: Promise<{ companyId: string }> },
) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { companyId } = await ctx.params;
  const tableParam = new URL(req.url).searchParams.get("table");
  const parsed = tableParam ? Number.parseInt(tableParam, 10) : 1;
  const tableNumber = Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
  const data = await fetchCompanyStudentResumes(db, companyId, tableNumber);
  if (!data) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (data.registrations.length === 0) {
    return NextResponse.json(
      { error: "No resumes for students booked with this company." },
      { status: 404 },
    );
  }

  const out = await buildResumesZipBuffer(data.registrations);
  const safeName = data.company.name.replace(/[^\w.-]+/g, "_").slice(0, 80);
  const filename = `${safeName}-resumes.zip`;

  return new NextResponse(new Uint8Array(out), {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}