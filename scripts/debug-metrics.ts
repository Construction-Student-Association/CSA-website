import { PrismaClient } from "../generated/prisma";
import {
  buildSlotDefinitionsForEvent,
  ensureCompanySlotsForEvent,
  getOrCreateEvent,
  mapCompanySlotsToTemplate,
  MAX_STUDENT_SLOT_BOOKINGS,
} from "../src/server/api/event";
import {
  normalizeSeekingMajor,
  SEEKING_MAJORS,
} from "../src/data/employer-options";

const db = new PrismaClient();

async function main() {
  const event = await getOrCreateEvent(db);
  console.log("event", event.id);

  const majorLabel = Object.fromEntries(
    SEEKING_MAJORS.map((m) => [m.value, m.label]),
  ) as Record<string, string>;

  const profiles = await db.studentProfile.findMany({
    where: { registrations: { some: { eventId: event.id } } },
    include: {
      registrations: {
        where: { eventId: event.id },
        include: { _count: { select: { bookings: true } } },
      },
    },
  });
  console.log("profiles", profiles.length);

  const byMajor = new Map<string, number>();
  let withZeroBookings = 0;
  let atMaxBookings = 0;
  for (const p of profiles) {
    const count = p.registrations[0]?._count.bookings ?? 0;
    if (count === 0) withZeroBookings++;
    if (count >= MAX_STUDENT_SLOT_BOOKINGS) atMaxBookings++;
    const key = normalizeSeekingMajor(p.major);
    byMajor.set(key, (byMajor.get(key) ?? 0) + 1);
  }

  const employers = await db.company.findMany({
    where: { employers: { some: {} } },
    select: { id: true },
  });
  const companyIds = employers.map((c) => c.id);
  console.log("companies", companyIds.length);

  await ensureCompanySlotsForEvent(db, event.id, companyIds, event);
  console.log("ensure done");

  const slotTemplate = buildSlotDefinitionsForEvent(event);
  const allSlots =
    companyIds.length === 0
      ? []
      : await db.companyTimeSlot.findMany({
          where: { eventId: event.id, companyId: { in: companyIds } },
          include: { booking: true },
        });

  const byCompany = new Map<string, typeof allSlots>();
  for (const slot of allSlots) {
    const list = byCompany.get(slot.companyId) ?? [];
    list.push(slot);
    byCompany.set(slot.companyId, list);
  }

  let bookableSlots = 0;
  let totalBookings = 0;
  for (const companyId of companyIds) {
    const mapped = mapCompanySlotsToTemplate(
      slotTemplate,
      byCompany.get(companyId) ?? [],
    );
    for (const slot of mapped) {
      if (slot.slotKind !== "BOOKABLE") continue;
      bookableSlots += 1;
      if (slot.booking) totalBookings += 1;
    }
  }

  console.log({
    totalRegistered: profiles.length,
    totalBookings,
    bookableSlots,
    majorLabel: Object.keys(majorLabel).length,
    withZeroBookings,
    atMaxBookings,
  });
}

main()
  .catch((e) => {
    console.error("FAIL", e);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());