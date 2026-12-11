import { PrismaClient } from "../generated/prisma/index.js";

const db = new PrismaClient();

async function main() {
  const event = await db.event.findFirst({ orderBy: { id: "asc" } });
  if (!event) return;
  const companies = await db.company.findMany({
    where: { employers: { some: {} } },
    select: { id: true, name: true },
  });
  const breaks = await db.companyTimeSlot.findMany({
    where: { eventId: event.id, slotKind: "BREAK" },
    select: {
      companyId: true,
      label: true,
      startsAt: true,
      adminBlockReason: true,
    },
    orderBy: { startsAt: "asc" },
  });
  console.log("Companies:", companies.length);
  console.log("BREAK rows:", breaks.length);
  const byLabel = new Map();
  for (const b of breaks) {
    const k = b.label;
    const list = byLabel.get(k) ?? [];
    list.push(b);
    byLabel.set(k, list);
  }
  for (const [label, list] of byLabel) {
    console.log(label, "count", list.length, "reason", list[0]?.adminBlockReason);
  }
  const label = "2:06 PM";
  const all = await db.companyTimeSlot.findMany({
    where: { eventId: event.id, label },
    include: { company: { select: { name: true } } },
  });
  console.log(
    "\nAll",
    label,
    all.map((s) => ({
      co: s.company.name,
      kind: s.slotKind,
      iso: s.startsAt.toISOString(),
    })),
  );
}

main().finally(() => db.$disconnect());