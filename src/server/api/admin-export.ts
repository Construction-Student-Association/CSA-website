import {
  SEEKING_FOR,
  labelForSeekingMajor,
} from "@/data/employer-options";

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

/** Stacked company/table sections for the admin Master Schedule download. */
export function buildMasterScheduleCsv(
  sections: {
    companyName: string;
    slots: { label: string; studentName: string | null }[];
  }[],
) {
  return sections
    .map((section) => buildCompanySlotsCsv(section.companyName, section.slots))
    .join("\n\n");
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
    paidAtLabel: string;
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
      "Paid at",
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
        r.paidAtLabel,
        r.companyDescription,
      ]),
    );
  }
  return lines.join("\n");
}

export function formatMajorForExport(raw: string | null | undefined) {
  return labelForSeekingMajor(raw);
}

export function formatSeekingMajorsForExport(values: string[]) {
  return values.map((v) => labelForSeekingMajor(v)).join("; ");
}

export function formatSeekingForExport(values: string[]) {
  return values.map((v) => seekingForLabel[v] ?? v).join("; ");
}