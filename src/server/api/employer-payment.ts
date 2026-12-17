import type { Sponsorship } from "../../../generated/prisma";

/** Paid sponsors have a sponsorship row with `paidAt` set (Square or admin-assigned). */
export function isPaidEmployerSponsorship(
  sponsorship: Pick<Sponsorship, "paidAt"> | null | undefined,
): boolean {
  return sponsorship?.paidAt != null;
}

export type EmployerPaymentStatus = "paid" | "registered";

export function employerPaymentStatus(
  sponsorship: Pick<Sponsorship, "paidAt"> | null | undefined,
): EmployerPaymentStatus {
  return isPaidEmployerSponsorship(sponsorship) ? "paid" : "registered";
}