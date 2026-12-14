import { NextResponse } from "next/server";

import { buildMasterScheduleCsv } from "@/server/api/admin-export";
import { fetchMasterScheduleExport } from "@/server/api/admin-export-data";
import { requireAdminSession } from "@/server/api/admin-auth";
import { db } from "@/server/db";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const sections = await fetchMasterScheduleExport(db);
  const csv = buildMasterScheduleCsv(sections);
  const filename = "master-schedule.csv";

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
