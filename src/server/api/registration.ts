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
  if (mode === "FORCE_CLOSED") return false;
  /** Admin override: ignore scheduled open/close until they return to AUTO. */
  if (mode === "FORCE_OPEN") return true;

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
    { defaultWhenUnset: false },
  );
}

/** Student signup per scheduled window only (ignores manual FORCE_*). */
export function isStudentRegistrationScheduledOpen(
  event: Pick<
    Event,
    "studentRegistrationOpensAt" | "studentRegistrationClosesAt"
  >,
  now: Date = new Date(),
) {
  return isRegistrationWindowOpen(
    {
      opensAt: event.studentRegistrationOpensAt,
      closesAt: event.studentRegistrationClosesAt,
      mode: "AUTO",
    },
    now,
    { defaultWhenUnset: false },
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
/** Employer signup per scheduled window only (ignores manual FORCE_*). */
export function isEmployerRegistrationScheduledOpen(
  event: Pick<
    Event,
    "employerRegistrationOpensAt" | "employerRegistrationClosesAt"
  >,
  now: Date = new Date(),
) {
  return isRegistrationWindowOpen(
    {
      opensAt: event.employerRegistrationOpensAt,
      closesAt: event.employerRegistrationClosesAt,
      mode: "AUTO",
    },
    now,
    { defaultWhenUnset: false },
  );
}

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
  if (!isEmployerRegistrationOpen(event, now)) return false;
  const remaining = await tablesRemaining(db, event);
  return remaining > 0;
}

export type StudentPortalPhase = "REGISTRATION" | "SCHEDULE_LOCKED" | "OFFSEASON";

const OFFSEASON_DAYS_AFTER_EVENT = 7;

/** First instant after which the student portal shows the offseason screen. */
export function studentOffseasonStartsAt(
  event: Pick<Event, "startsAt" | "endsAt">,
): Date | null {
  const anchor = event.endsAt ?? event.startsAt;
  if (!anchor) return null;
  const t = new Date(anchor.getTime());
  t.setUTCDate(t.getUTCDate() + OFFSEASON_DAYS_AFTER_EVENT);
  return t;
}

export function getStudentPortalPhase(
  event: Pick<
    Event,
    | "startsAt"
    | "endsAt"
    | "studentRegistrationOpensAt"
    | "studentRegistrationClosesAt"
    | "studentRegistrationMode"
  >,
  now: Date = new Date(),
): StudentPortalPhase {
  if (isStudentRegistrationOpen(event, now)) return "REGISTRATION";
  const offseasonStart = studentOffseasonStartsAt(event);
  if (offseasonStart && now >= offseasonStart) return "OFFSEASON";
  return "SCHEDULE_LOCKED";
}

/** Which signup cards to show on the public landing page. */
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
    /** Login cards stay on the landing page year-round. */
    showStudentCard: true,
    showEmployerCard: true,
    studentSignupOpen: studentOpen,
    employerSignupOpen: employerOpen,
    bothOpen: studentOpen && employerOpen,
  };
}