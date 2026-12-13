import { NextResponse } from "next/server";

import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { saveCompanyLogo } from "@/server/company-logos";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const employer = await db.employerProfile.findUnique({
    where: { userId: session.user.id },
  });

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing file" }, { status: 400 });
  }

  // During onboarding the company may not exist yet — store under user id staging key.
  const companyId = employer?.companyId ?? `pending-${session.user.id}`;

  try {
    const saved = await saveCompanyLogo(file, companyId);
    return NextResponse.json(saved);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Upload failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
