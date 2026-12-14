import { NextResponse } from "next/server";

import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { bufferAsResponseBody } from "@/server/file-storage-backend";
import {
  logoContentType,
  readCompanyLogo,
} from "@/server/company-logos";

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ companyId: string }> },
) {
  const { companyId } = await ctx.params;

  const company = await db.company.findUnique({
    where: { id: companyId },
    select: {
      id: true,
      logoObjectKey: true,
      approvalStatus: true,
      employers: { select: { userId: true }, take: 1 },
    },
  });

  if (!company?.logoObjectKey) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (company.approvalStatus !== "APPROVED") {
    const session = await auth();
    const isOwner =
      !!session?.user?.id &&
      company.employers.some((e) => e.userId === session.user.id);
    const isAdmin = session?.user?.role === "ADMIN";
    if (!isOwner && !isAdmin) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
  }

  try {
    const bytes = await readCompanyLogo(company.logoObjectKey);
    return new NextResponse(bufferAsResponseBody(bytes), {
      headers: {
        "Content-Type": logoContentType(company.logoObjectKey),
        "Cache-Control": "public, max-age=3600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
