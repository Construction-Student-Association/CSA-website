import { SEEKING_MAJORS } from "@/data/employer-options";

const majorLabel = Object.fromEntries(
  SEEKING_MAJORS.map((m) => [m.value, m.label]),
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
    email: string;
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
    slotKind: "BOOKABLE" | "BREAK";
  }[],
) {
  const lines = [
    row(["Company", companyName]),
    row(["Time", "Student", "Type"]),
  ];
  for (const s of slots) {
    lines.push(
      row([
        s.label,
        s.studentName ?? "",
        s.slotKind === "BREAK" ? "Break" : "Interview",
      ]),
    );
  }
  return lines.join("\n");
}