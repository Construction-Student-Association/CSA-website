import { PrismaClient } from "../generated/prisma/index.js";

const db = new PrismaClient();

async function main() {
  try {
    const events = await db.event.findMany({
      take: 5,
      select: {
        id: true,
        name: true,
        totalTables: true,
        silverTables: true,
        platinumTables: true,
      },
    });
    console.log("events:", events);

    const eventCols = await db.$queryRawUnsafe(
      `SELECT column_name FROM information_schema.columns WHERE table_name = 'Event' ORDER BY ordinal_position`,
    );
    console.log(
      "Event columns:",
      eventCols.map((c) => c.column_name).join(", "),
    );

    const slotCols = await db.$queryRawUnsafe(
      `SELECT column_name FROM information_schema.columns WHERE table_name = 'CompanyTimeSlot' ORDER BY ordinal_position`,
    );
    console.log(
      "CompanyTimeSlot columns:",
      slotCols.map((c) => c.column_name).join(", "),
    );
  } catch (e) {
    console.error("DB error:", e instanceof Error ? e.message : e);
    process.exitCode = 1;
  }
}

main().finally(async () => {
  await db.$disconnect();
});
