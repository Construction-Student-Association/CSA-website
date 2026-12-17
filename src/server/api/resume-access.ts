import { TRPCError } from "@trpc/server";

import { getOrCreateEvent } from "@/server/api/event";
import { isPaidEmployerSponsorship } from "@/server/api/employer-payment";
import type { Prisma, PrismaClient, SponsorshipTier } from "../../../generated/prisma";

export async function requirePaidEmployer(db: PrismaClient, userId: string) {
  const employer = await db.employerProfile.findUnique({
    where: { userId },
    include: { company: true },
  });
  if (!employer) {
    throw new TRPCError({
      code: "PRECONDITION_FAILED",
      message: "Complete employer registration first.",
    });
  }

  const event = await getOrCreateEvent(db);
  const sponsorship = await db.sponsorship.findUnique({
    where: {
      eventId_companyId: {
        eventId: event.id,
        companyId: employer.companyId,
      },
    },
  });
  if (!sponsorship || !isPaidEmployerSponsorship(sponsorship)) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Pay for a sponsorship to access resumes.",
    });
  }

  if (employer.company.approvalStatus !== "APPROVED") {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Resume access isn’t available yet.",
    });
  }

  return { employer, event, sponsorship };
}

export function resumeListWhere(
  eventId: string,
  companyId: string,
  tier: SponsorshipTier,
  tableNumber?: number,
): Prisma.StudentRegistrationWhereInput {
  const base: Prisma.StudentRegistrationWhereInput = {
    eventId,
    resumeObjectKey: { not: null },
  };

  if (tier === "SILVER" || tableNumber != null) {
    return {
      ...base,
      bookings: {
        some: {
          slot: {
            companyId,
            ...(tableNumber != null ? { tableNumber } : {}),
          },
        },
      },
    };
  }

  return base;
}

export function safeDownloadName(fullName: string, registrationId: string) {
  const base = fullName.replace(/[^\w.\- ]+/g, "_").trim() || "resume";
  return `${base}-${registrationId.slice(0, 8)}.pdf`;
}