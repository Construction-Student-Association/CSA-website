import type { Event, StudentRegistrationMode } from "../../../generated/prisma";
import type { PrismaClient } from "../../../generated/prisma";
import type { Prisma } from "../../../generated/prisma";

import { tablesRemaining } from "@/server/api/table-inventory";

type Db = PrismaClient | Prisma.TransactionClient;

type RegistrationWindow = {
  opensAt: Date | null;
  closesAt: Date | null;
  mode: StudentRegistrationMode;
};

export function isRegistrationWindowOpen(
  { opensAt, closesAt, mode }: RegistrationWindow,
  now: Date = new Date(),
  options?: { defaultWhenUnset?: boolean },
) {
  if (mode === "FORCE_OPEN") return true;
  if (mode === "FORCE_CLOSED") return false;

  const defaultWhenUnset = options?.defaultWhenUnset ?? false;
  if (!opensAt && !closesAt) return defaultWhenUnset;
  if (opensAt && now < opensAt) return false;
  if (closesAt && now > closesAt) return false;
  return true;
}

export function isStudentRegistrationOpen(
  event: Pick<
    Event,
    | "studentRegistrationOpensAt"
    | "studentRegistrationClosesAt"
    | "studentRegistrationMode"
  >,
  now: Date = new Date(),
) {
  return isRegistrationWindowOpen(
    {
      opensAt: event.studentRegistrationOpensAt,
      closesAt: event.studentRegistrationClosesAt,
      mode: event.studentRegistrationMode,
    },
    now,
    { defaultWhenUnset: true },
  );
}

export function isEmployerRegistrationOpen(
  event: Pick<
    Event,
    | "employerRegistrationOpensAt"
    | "employerRegistrationClosesAt"
    | "employerRegistrationMode"
  >,
  now: Date = new Date(),
) {
  return isRegistrationWindowOpen(
    {
      opensAt: event.employerRegistrationOpensAt,
      closesAt: event.employerRegistrationClosesAt,
      mode: event.employerRegistrationMode,
    },
    now,
    { defaultWhenUnset: false },
  );
}

/** Employer signup stays closed when table inventory is full. */
export async function isEmployerSignupOpen(
  db: Db,
  event: Pick<
    Event,
    | "id"
    | "totalTables"
    | "employerRegistrationOpensAt"
    | "employerRegistrationClosesAt"
    | "employerRegistrationMode"
  >,
  now: Date = new Date(),
) {
  if (event.employerRegistrationMode === "FORCE_CLOSED") return false;
  const remaining = await tablesRemaining(db, event);
  if (remaining <= 0) return false;
  if (event.employerRegistrationMode === "FORCE_OPEN") return true;
  return isEmployerRegistrationOpen(event, now);
}

/** Only one registration path on the public landing page at a time. */
export function constructionConnectionsLandingCards(
  event: Pick<
    Event,
    | "studentRegistrationOpensAt"
    | "studentRegistrationClosesAt"
    | "studentRegistrationMode"
    | "employerRegistrationOpensAt"
    | "employerRegistrationClosesAt"
    | "employerRegistrationMode"
  >,
  employerOpen: boolean,
  now: Date = new Date(),
) {
  const studentOpen = isStudentRegistrationOpen(event, now);

  return {
    studentOpen,
    employerOpen,
    showStudentCard: studentOpen && !employerOpen,
    showEmployerCard: employerOpen && !studentOpen,
    bothOpen: studentOpen && employerOpen,
  };
}