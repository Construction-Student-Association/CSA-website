import {
  formatMajorForExport,
  formatSeekingForExport,
  formatSeekingMajorsForExport,
} from "@/server/api/admin-export";
import {
  formatCompanyScheduleName,
  getCompanyTableCountForEvent,
  getCompanyTableCountsForEvent,
} from "@/server/api/company-tables";
import { formatEventDateTime } from "@/lib/event-timezone";
import type { PrismaDbClient } from "@/server/api/event";
import { buildSlotDefinitionsForEvent, getOrCreateEvent, mapCompanySlotsToTemplate } from "@/server/api/event";
import { isPaidEmployerSponsorship } from "@/server/api/employer-payment";

export type MasterScheduleSection = {
  companyName: string;
  slots: { label: string; studentName: string | null }[];
};

/** All companies/tables with every event timeslot (student name or blank). */
export async function fetchMasterScheduleExport(
  db: PrismaDbClient,
): Promise<MasterScheduleSection[]> {
  const event = await getOrCreateEvent(db);
  const companies = await db.company.findMany({
    where: { employers: { some: {} } },
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });
  if (companies.length === 0) return [];

  const companyIds = companies.map((c) => c.id);
  const tableCounts = await getCompanyTableCountsForEvent(
    db,
    event.id,
    companyIds,
  );
  const template = buildSlotDefinitionsForEvent(event);

  const sections: MasterScheduleSection[] = [];
  for (const company of companies) {
    const tableCount = tableCounts.get(company.id) ?? 1;
    for (let tableNumber = 1; tableNumber <= tableCount; tableNumber++) {
      const slots = await db.companyTimeSlot.findMany({
        where: {
          eventId: event.id,
          companyId: company.id,
          tableNumber,
        },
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
      const mapped = mapCompanySlotsToTemplate(
        template,
        slots,
        undefined,
        tableNumber,
      );
      sections.push({
        companyName: formatCompanyScheduleName(
          company.name,
          tableNumber,
          tableCount,
        ),
        slots: mapped.map((s) => ({
          label: s.label,
          studentName: s.booking?.registration.student.fullName ?? null,
        })),
      });
    }
  }

  return sections;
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
        },
      },
    },
  });

  return employers.map((ep) => {
    const sponsorship = ep.company.sponsorships[0] ?? null;
    const paid = isPaidEmployerSponsorship(sponsorship);
    const tier = paid ? (sponsorship?.tier ?? "") : "";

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
      sponsorshipTier: tier,
      paidAtLabel:
        paid && sponsorship?.paidAt
          ? (formatEventDateTime(sponsorship.paidAt) ?? "")
          : "",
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