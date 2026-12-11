import type { PrismaDbClient } from "@/server/api/event";
import { getOrCreateEvent } from "@/server/api/event";

export async function fetchEventBookingsExportRows(db: PrismaDbClient) {
  const event = await getOrCreateEvent(db);
  const bookings = await db.studentSlotBooking.findMany({
    where: { slot: { eventId: event.id } },
    include: {
      registration: {
        include: {
          student: { include: { user: { select: { email: true } } } },
        },
      },
      slot: { include: { company: { select: { name: true } } } },
    },
    orderBy: [
      { slot: { company: { name: "asc" } } },
      { slot: { startsAt: "asc" } },
    ],
  });

  return bookings.map((b) => ({
    fullName: b.registration.student.fullName,
    email: b.registration.student.user.email,
    major: b.registration.student.major,
    gradYear: b.registration.student.gradYear,
    companyName: b.slot.company.name,
    timeLabel: b.slot.label,
  }));
}

export async function fetchCompanySlotsExport(
  db: PrismaDbClient,
  companyId: string,
) {
  const event = await getOrCreateEvent(db);
  const company = await db.company.findFirst({
    where: { id: companyId, employers: { some: {} } },
    select: { name: true },
  });
  if (!company) return null;

  const slots = await db.companyTimeSlot.findMany({
    where: { eventId: event.id, companyId },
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

  return {
    companyName: company.name,
    slots: slots.map((s) => ({
      label: s.label,
      studentName: s.booking?.registration.student.fullName ?? null,
      slotKind: s.slotKind,
    })),
  };
}