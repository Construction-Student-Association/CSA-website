import { NextResponse } from "next/server";

import { buildStudentsRosterCsv } from "@/server/api/admin-export";
import { fetchStudentsRosterExportRows } from "@/server/api/admin-export-data";
import { requireAdminSession } from "@/server/api/admin-auth";
import { db } from "@/server/db";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await fetchStudentsRosterExportRows(db);
  const csv = buildStudentsRosterCsv(rows);

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition":
        'attachment; filename="construction-connections-students.csv"',
    },
  });
}