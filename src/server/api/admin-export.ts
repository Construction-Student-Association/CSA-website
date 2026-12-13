import { SEEKING_FOR, SEEKING_MAJORS } from "@/data/employer-options";

const majorLabel = Object.fromEntries(
  SEEKING_MAJORS.map((m) => [m.value, m.label]),
) as Record<string, string>;

const seekingForLabel = Object.fromEntries(
  SEEKING_FOR.map((m) => [m.value, m.label]),
) as Record<string, string>;

function csvEscape(value: string) {
  if (/[",\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function row(cells: string[]) {
  return cells.map(csvEscape).join(",");
}

export function buildEventBookingsCsv(
  rows: {
    fullName: string;
    email: string | null;
    major: string | null;
    gradYear: number | null;
    companyName: string;
    timeLabel: string;
  }[],
) {
  const lines = [
    row([
      "Student Name",
      "Email",
      "Major",
      "Grad Year",
      "Company",
      "Time Slot",
    ]),
  ];
  for (const r of rows) {
    lines.push(
      row([
        r.fullName,
        r.email ?? "",
        r.major ? (majorLabel[r.major] ?? r.major) : "",
        r.gradYear?.toString() ?? "",
        r.companyName,
        r.timeLabel,
      ]),
    );
  }
  return lines.join("\n");
}

export function buildCompanySlotsCsv(
  companyName: string,
  slots: {
    label: string;
    studentName: string | null;
  }[],
) {
  const lines = [
    row(["Company", companyName]),
    row(["Time", "Student"]),
  ];
  for (const s of slots) {
    lines.push(row([s.label, s.studentName ?? ""]));
  }
  return lines.join("\n");
}

export function buildStudentsRosterCsv(
  rows: {
    fullName: string;
    email: string;
    major: string;
    gradYear: number | null;
    bookingCount: number;
    hasResume: boolean;
    resumeFileName: string | null;
  }[],
) {
  const lines = [
    row([
      "Full Name",
      "Email",
      "Major",
      "Grad Year",
      "Interview bookings (count)",
      "Resume uploaded",
      "Resume file name",
    ]),
  ];
  for (const r of rows) {
    lines.push(
      row([
        r.fullName,
        r.email,
        r.major,
        r.gradYear?.toString() ?? "",
        String(r.bookingCount),
        r.hasResume ? "Yes" : "No",
        r.resumeFileName ?? "",
      ]),
    );
  }
  return lines.join("\n");
}

export function buildEmployersRosterCsv(
  rows: {
    companyName: string;
    website: string;
    approvalStatus: string;
    accountEmail: string;
    contactEmail: string;
    representative1: string;
    representative2: string;
    representative3: string;
    representative4: string;
    phone: string;
    seekingMajors: string;
    seekingFor: string;
    sponsorshipTier: string;
    companyDescription: string;
  }[],
) {
  const lines = [
    row([
      "Company",
      "Website",
      "Approval status",
      "Account email",
      "Contact email",
      "Representative 1",
      "Representative 2",
      "Representative 3",
      "Representative 4",
      "Phone",
      "Seeking majors",
      "Hiring for",
      "Sponsorship tier",
      "Company description",
    ]),
  ];
  for (const r of rows) {
    lines.push(
      row([
        r.companyName,
        r.website,
        r.approvalStatus,
        r.accountEmail,
        r.contactEmail,
        r.representative1,
        r.representative2,
        r.representative3,
        r.representative4,
        r.phone,
        r.seekingMajors,
        r.seekingFor,
        r.sponsorshipTier,
        r.companyDescription,
      ]),
    );
  }
  return lines.join("\n");
}

export function formatMajorForExport(raw: string | null | undefined) {
  if (!raw?.trim()) return "";
  return majorLabel[raw] ?? raw;
}

export function formatSeekingMajorsForExport(values: string[]) {
  return values.map((v) => majorLabel[v] ?? v).join("; ");
}

export function formatSeekingForExport(values: string[]) {
  return values.map((v) => seekingForLabel[v] ?? v).join("; ");
}