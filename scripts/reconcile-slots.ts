import { PrismaClient } from "../generated/prisma";
import {
  ensureCompanySlotsForEvent,
  getOrCreateEvent,
} from "../src/server/api/event";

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
    const n = await db.companyTimeSlot.count({
      where: { eventId: event.id, companyId: c.id },
    });
    console.log(c.name, "slots:", n);
  }
  const bookings = await db.studentSlotBooking.findMany({
    where: { slot: { eventId: event.id } },
    include: { slot: { select: { label: true, companyId: true } } },
  });
  console.log("bookings:", bookings.length);
}

main()
  .catch(console.error)
  .finally(() => db.$disconnect());