import { PrismaClient } from "../generated/prisma/index.js";

function easternMinutes(d) {
  const f = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = Object.fromEntries(
    f.formatToParts(d).filter((p) => p.type !== "literal").map((p) => [p.type, p.value]),
  );
  return Number(parts.hour) * 60 + Number(parts.minute);
}

const db = new PrismaClient();
const eventId = "cmwv3joy50004uyvwnscfrdvl";
const tribunalId = "cmwv3jlvw0001uyvw7xt0kxuy";

async function main() {
  const slots = await db.companyTimeSlot.findMany({
    where: { eventId, companyId: tribunalId },
    include: { booking: true },
    orderBy: { startsAt: "asc" },
  });
  const byMin = new Map();
  for (const s of slots) {
    const m = easternMinutes(s.startsAt);
    const list = byMin.get(m) ?? [];
    list.push(s);
    byMin.set(m, list);
  }
  const dupes = [...byMin.entries()].filter(([, g]) => g.length > 1);
  console.log("Tribunal slots:", slots.length, "eastern-minute dupes:", dupes.length);
  for (const [min, g] of dupes) {
    console.log("minute", min, g.map((s) => ({
      id: s.id.slice(0, 10),
      label: s.label,
      iso: s.startsAt.toISOString(),
      booked: Boolean(s.booking),
    })));
  }
  const booked = slots.filter((s) => s.booking);
  console.log("\nBooked tribunal slots:", booked.map((s) => ({
    id: s.id,
    label: s.label,
    iso: s.startsAt.toISOString(),
    emin: easternMinutes(s.startsAt),
  })));

  const mins = slots.map((s) => easternMinutes(s.startsAt));
  console.log("\nunique eastern minutes:", new Set(mins).size);
  console.log("first 5 labels:", slots.slice(0, 5).map((s) => s.label));
  console.log("slot 20-25:", slots.slice(20, 26).map((s) => ({
    label: s.label,
    emin: easternMinutes(s.startsAt),
  })));
}

main().finally(() => db.$disconnect());