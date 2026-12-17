import type { PrismaClient } from "../../../generated/prisma";
import type { Prisma } from "../../../generated/prisma";

type Db = PrismaClient | Prisma.TransactionClient;

export async function tablesUsed(db: Db, eventId: string) {
  const [holds, paid] = await Promise.all([
    db.sponsorshipHold.findMany({
      where: { eventId, status: "HOLD" },
      select: { tables: true },
    }),
    db.sponsorship.findMany({
      where: { eventId, paidAt: { not: null } },
      select: { tables: true },
    }),
  ]);

  return (
    holds.reduce((sum, h) => sum + h.tables, 0) +
    paid.reduce((sum, s) => sum + s.tables, 0)
  );
}

export async function tablesRemaining(
  db: Db,
  event: { id: string; totalTables: number },
) {
  const used = await tablesUsed(db, event.id);
  return Math.max(0, event.totalTables - used);
}