import { PrismaClient } from "../generated/prisma/index.js";

const db = new PrismaClient();

async function main() {
  const event = await db.event.findFirst({ orderBy: { id: "asc" } });
  if (!event) {
    console.log("no event");
    return;
  }
  const companies = await db.company.findMany({
    where: { employers: { some: {} } },
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });
  console.log("Event:", event.id);
  console.log("Companies:", companies);

  const bookings = await db.studentSlotBooking.findMany({
    where: { slot: { eventId: event.id } },
    include: {
      registration: {
        include: { student: { select: { fullName: true, userId: true } } },
      },
      slot: {
        select: {
          id: true,
          label: true,
          companyId: true,
          startsAt: true,
        },
      },
    },
  });
  console.log("\nAll bookings:");
  for (const b of bookings) {
    const co = companies.find((c) => c.id === b.slot.companyId);
    console.log({
      student: b.registration.student.fullName,
      company: co?.name ?? b.slot.companyId,
      slotId: b.slot.id,
      label: b.slot.label,
      startsAt: b.slot.startsAt.toISOString(),
    });
  }

  for (const c of companies) {
    const slots = await db.companyTimeSlot.findMany({
      where: { eventId: event.id, companyId: c.id },
      include: { booking: { select: { id: true, registrationId: true } } },
      orderBy: { startsAt: "asc" },
    });
    const byIso = new Map();
    for (const s of slots) {
      const k = s.startsAt.toISOString();
      const list = byIso.get(k) ?? [];
      list.push(s);
      byIso.set(k, list);
    }
    const dupeGroups = [...byIso.values()].filter((g) => g.length > 1);
    console.log(`\n--- ${c.name} (${c.id})`);
    console.log("  total slots:", slots.length);
    console.log("  duplicate time groups:", dupeGroups.length);
    for (const g of dupeGroups.slice(0, 3)) {
      console.log(
        "   dup:",
        g.map((s) => ({
          id: s.id.slice(0, 8),
          booked: Boolean(s.booking),
        })),
      );
    }
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());