import { TRPCError } from "@trpc/server";

import type { Prisma } from "../../../generated/prisma";
import type { PrismaClient } from "../../../generated/prisma";

type Db = PrismaClient | Prisma.TransactionClient;

export async function removeStudentAccount(db: Db, userId: string, eventId: string) {
  const profile = await db.studentProfile.findUnique({
    where: { userId },
    select: { id: true },
  });
  if (!profile) {
    throw new TRPCError({
      code: "NOT_FOUND",
      message: "Student profile not found.",
    });
  }

  const registration = await db.studentRegistration.findUnique({
    where: {
      eventId_studentId: { eventId, studentId: profile.id },
    },
    select: { id: true },
  });

  if (registration) {
    await db.studentSlotBooking.deleteMany({
      where: { registrationId: registration.id },
    });
    await db.studentRegistration.delete({ where: { id: registration.id } });
  }

  await db.studentProfile.delete({ where: { id: profile.id } });
  await db.user.delete({ where: { id: userId } });
}