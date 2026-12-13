import type { PrismaDbClient } from "@/server/api/event";

export const SCHEDULE_UNIT_SEP = "::";

export function formatCompanyScheduleName(
  companyName: string,
  tableNumber: number,
  tableCount: number,
) {
  if (tableCount <= 1) return companyName;
  return `${companyName} Table ${tableNumber}`;
}

export function encodeScheduleUnitId(companyId: string, tableNumber: number) {
  return `${companyId}${SCHEDULE_UNIT_SEP}${tableNumber}`;
}

export function parseScheduleUnitId(unitId: string) {
  const sep = unitId.lastIndexOf(SCHEDULE_UNIT_SEP);
  if (sep === -1) {
    return { companyId: unitId, tableNumber: 1 };
  }
  const companyId = unitId.slice(0, sep);
  const tableNumber = Number.parseInt(unitId.slice(sep + SCHEDULE_UNIT_SEP.length), 10);
  return {
    companyId,
    tableNumber: Number.isFinite(tableNumber) && tableNumber >= 1 ? tableNumber : 1,
  };
}

export function normalizeTableCount(tables: number | null | undefined) {
  if (tables == null || tables < 1) return 1;
  return Math.min(Math.floor(tables), 2);
}

/** Paid sponsorship or active hold determines how many parallel schedules exist. */
export async function getCompanyTableCountsForEvent(
  db: PrismaDbClient,
  eventId: string,
  companyIds: string[],
): Promise<Map<string, number>> {
  const counts = new Map<string, number>();
  for (const id of companyIds) counts.set(id, 1);
  if (companyIds.length === 0) return counts;

  const [sponsorships, holds] = await Promise.all([
    db.sponsorship.findMany({
      where: {
        eventId,
        companyId: { in: companyIds },
        paidAt: { not: null },
      },
      select: { companyId: true, tables: true },
    }),
    db.sponsorshipHold.findMany({
      where: {
        eventId,
        companyId: { in: companyIds },
        status: "HOLD",
        expiresAt: { gt: new Date() },
      },
      select: { companyId: true, tables: true },
    }),
  ]);

  for (const s of sponsorships) {
    counts.set(s.companyId, normalizeTableCount(s.tables));
  }
  for (const h of holds) {
    const existing = counts.get(h.companyId) ?? 1;
    counts.set(
      h.companyId,
      Math.max(existing, normalizeTableCount(h.tables)),
    );
  }

  return counts;
}

export async function getCompanyTableCountForEvent(
  db: PrismaDbClient,
  eventId: string,
  companyId: string,
) {
  const map = await getCompanyTableCountsForEvent(db, eventId, [companyId]);
  return map.get(companyId) ?? 1;
}