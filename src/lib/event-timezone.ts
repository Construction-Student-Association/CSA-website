/** Construction Connections event wall time (DST handled by IANA zone). */
export const EVENT_TIME_ZONE = "America/New_York";

const dateFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: EVENT_TIME_ZONE,
  dateStyle: "medium",
});

const dateTimeFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: EVENT_TIME_ZONE,
  dateStyle: "medium",
  timeStyle: "short",
});

const wallPartsFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: EVENT_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function getEasternWallParts(d: Date) {
  const parts = Object.fromEntries(
    wallPartsFmt
      .formatToParts(d)
      .filter((p) => p.type !== "literal")
      .map((p) => [p.type, p.value]),
  );
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour === "24" ? "0" : parts.hour),
    minute: Number(parts.minute),
  };
}

/** Convert Eastern wall clock to UTC instant (iterative; handles DST). */
export function easternWallTimeToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
) {
  let t = Date.UTC(year, month - 1, day, hour, minute);
  for (let i = 0; i < 4; i++) {
    const w = getEasternWallParts(new Date(t));
    const desired = Date.UTC(year, month - 1, day, hour, minute);
    const actual = Date.UTC(w.year, w.month - 1, w.day, w.hour, w.minute);
    t += desired - actual;
  }
  return new Date(t);
}

export function utcToEasternDateInput(d: Date) {
  const w = getEasternWallParts(d);
  return `${w.year}-${String(w.month).padStart(2, "0")}-${String(w.day).padStart(2, "0")}`;
}

export function utcToEasternTimeInput(d: Date) {
  const w = getEasternWallParts(d);
  return `${String(w.hour).padStart(2, "0")}:${String(w.minute).padStart(2, "0")}`;
}

export function easternDateAndTimeToUtc(date: string, time: string) {
  const [y, m, day] = date.split("-").map(Number);
  const [h, min] = time.split(":").map(Number);
  if (!y || !m || !day || h === undefined || min === undefined) {
    throw new Error("Invalid date or time.");
  }
  return easternWallTimeToUtc(y, m, day, h, min);
}

export function formatEventDate(d: Date | null | undefined) {
  if (!d) return null;
  return dateFmt.format(d);
}

export function formatEventDateTime(d: Date | null | undefined) {
  if (!d) return null;
  return `${dateTimeFmt.format(d)} ET`;
}

export function formatRegistrationWindowLabel(
  open: Date | null | undefined,
  close: Date | null | undefined,
) {
  if (open && close) {
    return `${formatEventDateTime(open)} – ${formatEventDateTime(close)}`;
  }
  if (open) return `Opens ${formatEventDateTime(open)}`;
  if (close) return `Closes ${formatEventDateTime(close)}`;
  return "Not scheduled yet";
}