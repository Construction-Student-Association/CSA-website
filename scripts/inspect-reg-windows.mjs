import { PrismaClient } from "../generated/prisma/index.js";
import {
  isEmployerSignupOpen,
  isStudentRegistrationOpen,
} from "../src/server/api/registration.ts";

const db = new PrismaClient();

async function main() {
  const e = await db.event.findFirst({ orderBy: { id: "asc" } });
  if (!e) return;
  const now = new Date();
  console.log({
    now: now.toISOString(),
    studentMode: e.studentRegistrationMode,
    studentOpens: e.studentRegistrationOpensAt?.toISOString() ?? null,
    studentCloses: e.studentRegistrationClosesAt?.toISOString() ?? null,
    studentOpen: isStudentRegistrationOpen(e, now),
    employerMode: e.employerRegistrationMode,
    employerOpens: e.employerRegistrationOpensAt?.toISOString() ?? null,
    employerCloses: e.employerRegistrationClosesAt?.toISOString() ?? null,
    employerOpen: await isEmployerSignupOpen(db, e, now),
  });
}

main().finally(() => db.$disconnect());