import { NextResponse } from "next/server";

import { buildCompanySlotsCsv } from "@/server/api/admin-export";
import { fetchCompanySlotsExport } from "@/server/api/admin-export-data";
import { requireAdminSession } from "@/server/api/admin-auth";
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
  const tableNumber = tableParam ? Math.max(1, Number.parseInt(tableParam, 10)) : 1;
  const data = await fetchCompanySlotsExport(
    db,
    companyId,
    Number.isFinite(tableNumber) ? tableNumber : 1,
  );
  if (!data) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const csv = buildCompanySlotsCsv(data.companyName, data.slots);
  const safeName = data.companyName.replace(/[^\w.-]+/g, "_").slice(0, 80);
  const filename = `${safeName}-schedule.csv`;

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}