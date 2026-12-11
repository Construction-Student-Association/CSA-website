import type { Prisma } from "../../../generated/prisma";

/** Companies eligible for schedules, slots, and employer self-serve payment. */
export const scheduleCompanyWhere = {
  approvalStatus: "APPROVED",
  employers: { some: {} },
} satisfies Prisma.CompanyWhereInput;

export const pendingCompanyWhere = {
  approvalStatus: "PENDING",
  employers: { some: {} },
} satisfies Prisma.CompanyWhereInput;