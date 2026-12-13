import {
  formatMajorForExport,
  formatSeekingForExport,
  formatSeekingMajorsForExport,
} from "@/server/api/admin-export";
import {
  formatCompanyScheduleName,
  getCompanyTableCountForEvent,
} from "@/server/api/company-tables";
import type { PrismaDbClient } from "@/server/api/event";
import { buildSlotDefinitionsForEvent, getOrCreateEvent, mapCompanySlotsToTemplate } from "@/server/api/event";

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
      slot: {
        include: { company: { select: { name: true } } },
      },
    },
    orderBy: [
      { slot: { company: { name: "asc" } } },
      { slot: { startsAt: "asc" } },
    ],
  });

  const companyIds = [
    ...new Set(bookings.map((b) => b.slot.companyId)),
  ];
  const tableCountMap = new Map<string, number>();
  await Promise.all(
    companyIds.map(async (id) => {
      tableCountMap.set(
        id,
        await getCompanyTableCountForEvent(db, event.id, id),
      );
    }),
  );

  return bookings.map((b) => {
    const tableCount = tableCountMap.get(b.slot.companyId) ?? 1;
    return {
      fullName: b.registration.student.fullName,
      email: b.registration.student.user.email,
      major: b.registration.student.major,
      gradYear: b.registration.student.gradYear,
      companyName: formatCompanyScheduleName(
        b.slot.company.name,
        b.slot.tableNumber,
        tableCount,
      ),
      timeLabel: b.slot.label,
    };
  });
}

export async function fetchCompanySlotsExport(
  db: PrismaDbClient,
  companyId: string,
  tableNumber = 1,
) {
  const event = await getOrCreateEvent(db);
  const company = await db.company.findFirst({
    where: { id: companyId, employers: { some: {} } },
    select: { name: true },
  });
  if (!company) return null;

  const tableCount = await getCompanyTableCountForEvent(db, event.id, companyId);
  const slots = await db.companyTimeSlot.findMany({
    where: { eventId: event.id, companyId, tableNumber },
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

  const template = buildSlotDefinitionsForEvent(event);
  const mapped = mapCompanySlotsToTemplate(template, slots, undefined, tableNumber);

  return {
    companyName: formatCompanyScheduleName(
      company.name,
      tableNumber,
      tableCount,
    ),
    slots: mapped.map((s) => ({
      label: s.label,
      studentName: s.booking?.registration.student.fullName ?? null,
    })),
  };
}

export async function fetchStudentsRosterExportRows(db: PrismaDbClient) {
  const event = await getOrCreateEvent(db);
  const profiles = await db.studentProfile.findMany({
    where: { registrations: { some: { eventId: event.id } } },
    orderBy: { fullName: "asc" },
    include: {
      user: { select: { email: true } },
      registrations: {
        where: { eventId: event.id },
        include: { _count: { select: { bookings: true } } },
      },
    },
  });

  return profiles.map((p) => {
    const reg = p.registrations[0];
    return {
      fullName: p.fullName,
      email: p.user.email ?? "",
      major: formatMajorForExport(p.major),
      gradYear: p.gradYear,
      bookingCount: reg?._count.bookings ?? 0,
      hasResume: Boolean(reg?.resumeObjectKey),
      resumeFileName: reg?.resumeFileName ?? null,
    };
  });
}

export async function fetchEmployersRosterExportRows(db: PrismaDbClient) {
  const event = await getOrCreateEvent(db);
  const employers = await db.employerProfile.findMany({
    orderBy: { company: { name: "asc" } },
    include: {
      user: { select: { email: true } },
      company: {
        include: {
          sponsorships: { where: { eventId: event.id } },
          holds: {
            where: { eventId: event.id, status: "HOLD" },
            orderBy: { expiresAt: "desc" },
            take: 1,
          },
        },
      },
    },
  });

  return employers.map((ep) => {
    const sponsorship = ep.company.sponsorships[0] ?? null;
    const hold = ep.company.holds[0] ?? null;
    const tier = sponsorship?.tier ?? hold?.tier ?? null;

    return {
      companyName: ep.company.name,
      website: ep.company.website ?? "",
      approvalStatus: ep.company.approvalStatus,
      accountEmail: ep.user.email ?? "",
      contactEmail: ep.contactEmail ?? "",
      representative1: ep.representative1,
      representative2: ep.representative2 ?? "",
      representative3: ep.representative3 ?? "",
      representative4: ep.representative4 ?? "",
      phone: ep.phone ?? "",
      seekingMajors: formatSeekingMajorsForExport(ep.seekingMajors),
      seekingFor: formatSeekingForExport(ep.seekingFor),
      sponsorshipTier: tier ?? "",
      companyDescription: ep.company.description ?? "",
    };
  });
}

export async function fetchAllStudentResumesForEvent(db: PrismaDbClient) {
  const event = await getOrCreateEvent(db);
  return db.studentRegistration.findMany({
    where: {
      eventId: event.id,
      resumeObjectKey: { not: null },
    },
    include: { student: true },
    orderBy: { student: { fullName: "asc" } },
  });
}

export async function fetchCompanyStudentResumes(
  db: PrismaDbClient,
  companyId: string,
  tableNumber = 1,
) {
  const event = await getOrCreateEvent(db);
  const company = await db.company.findFirst({
    where: { id: companyId, employers: { some: {} } },
    select: { id: true, name: true },
  });
  if (!company) return null;

  const registrations = await db.studentRegistration.findMany({
    where: {
      eventId: event.id,
      resumeObjectKey: { not: null },
      bookings: {
        some: {
          slot: { eventId: event.id, companyId, tableNumber },
        },
      },
    },
    include: { student: true },
    orderBy: { student: { fullName: "asc" } },
  });

  return { company, registrations };
}