import { TRPCError } from "@trpc/server";

import type { PrismaClient } from "../../../generated/prisma";
import type { Prisma } from "../../../generated/prisma";

type Db = PrismaClient | Prisma.TransactionClient;

/** Remove a denied employer and company from the event (and delete their account). */
export async function removeEmployerCompany(
  db: Db,
  companyId: string,
  eventId: string,
) {
  const employer = await db.employerProfile.findFirst({
    where: { companyId },
    select: { id: true, userId: true },
  });
  if (!employer) {
    throw new TRPCError({
      code: "NOT_FOUND",
      message: "Employer profile not found.",
    });
  }

  const slotIds = await db.companyTimeSlot.findMany({
    where: { eventId, companyId },
    select: { id: true },
  });
  if (slotIds.length > 0) {
    await db.studentSlotBooking.deleteMany({
      where: { slotId: { in: slotIds.map((s) => s.id) } },
    });
  }

  await db.companyTimeSlot.deleteMany({ where: { eventId, companyId } });
  await db.sponsorshipHold.deleteMany({ where: { eventId, companyId } });
  await db.sponsorship.deleteMany({ where: { eventId, companyId } });
  await db.employerProfile.delete({ where: { id: employer.id } });
  await db.company.delete({ where: { id: companyId } });
  await db.user.delete({ where: { id: employer.userId } });
}