import {
  encodeScheduleUnitId,
  formatCompanyScheduleName,
  getCompanyTableCountsForEvent,
} from "@/server/api/company-tables";
import type { PrismaDbClient } from "@/server/api/event";
import {
  buildSlotDefinitionsForEvent,
  getOrCreateEvent,
  mapCompanySlotsToTemplate,
} from "@/server/api/event";

export type AdminScheduleUnit = {
  id: string;
  companyId: string;
  tableNumber: number;
  name: string;
  slots: {
    id: string;
    label: string;
    startsAt: Date;
    endsAt: Date;
    slotKind: "BOOKABLE" | "BREAK";
    adminBlockReason: string | null;
    isBlocked: boolean;
    isBooked: boolean;
    studentName: string | null;
  }[];
};

/** Read-only schedule rows per company table (no slot reconciliation). */
export async function fetchAdminScheduleUnits(
  db: PrismaDbClient,
): Promise<AdminScheduleUnit[]> {
  const event = await getOrCreateEvent(db);
  const companies = await db.company.findMany({
    where: { employers: { some: {} } },
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });
  const companyIds = companies.map((c) => c.id);
  if (companyIds.length === 0) return [];

  const slotTemplate = buildSlotDefinitionsForEvent(event);
  const slots = await db.companyTimeSlot.findMany({
    where: { eventId: event.id, companyId: { in: companyIds } },
    orderBy: { startsAt: "asc" },
    include: {
      booking: {
        include: {
          registration: {
            include: { student: { select: { fullName: true } } },
          },
        },
      },
    },
  });

  const byCompany = new Map<string, typeof slots>();
  for (const slot of slots) {
    const list = byCompany.get(slot.companyId) ?? [];
    list.push(slot);
    byCompany.set(slot.companyId, list);
  }

  const tableCounts = await getCompanyTableCountsForEvent(
    db,
    event.id,
    companyIds,
  );

  const rows: AdminScheduleUnit[] = [];
  for (const company of companies) {
    const tableCount = tableCounts.get(company.id) ?? 1;
    const companySlots = byCompany.get(company.id) ?? [];
    for (let tableNumber = 1; tableNumber <= tableCount; tableNumber++) {
      rows.push({
        id: encodeScheduleUnitId(company.id, tableNumber),
        companyId: company.id,
        tableNumber,
        name: formatCompanyScheduleName(company.name, tableNumber, tableCount),
        slots: mapCompanySlotsToTemplate(
          slotTemplate,
          companySlots,
          undefined,
          tableNumber,
        ).map((slot) => ({
          id: slot.id,
          label: slot.label,
          startsAt: slot.startsAt,
          endsAt: slot.endsAt,
          slotKind: slot.slotKind,
          adminBlockReason: slot.adminBlockReason,
          isBlocked: slot.slotKind === "BREAK",
          isBooked: Boolean(slot.booking),
          studentName: slot.booking?.registration.student.fullName ?? null,
        })),
      });
    }
  }

  return rows;
}