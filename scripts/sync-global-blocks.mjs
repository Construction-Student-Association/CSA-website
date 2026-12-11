import { PrismaClient } from "../generated/prisma/index.js";
import { ensureCompanySlotsForEvent, getOrCreateEvent } from "../src/server/api/event.ts";

const db = new PrismaClient();

async function main() {
  const event = await getOrCreateEvent(db);
  const companies = await db.company.findMany({
    where: { employers: { some: {} } },
    select: { id: true, name: true },
  });
  await ensureCompanySlotsForEvent(
    db,
    event.id,
    companies.map((c) => c.id),
    event,
  );
  for (const c of companies) {
    const breaks = await db.companyTimeSlot.count({
      where: { eventId: event.id, companyId: c.id, slotKind: "BREAK" },
    });
    console.log(c.name, "BREAK slots:", breaks);
  }
}

main().finally(() => db.$disconnect());