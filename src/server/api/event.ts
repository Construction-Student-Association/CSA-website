import {
  easternWallTimeToUtc,
  getEasternWallParts,
} from "@/lib/event-timezone";
import type { Event, Prisma, PrismaClient } from "../../../generated/prisma";

export type PrismaDbClient = PrismaClient | Prisma.TransactionClient;
import { DEFAULT_TOTAL_TABLES, EVENT_NAME } from "@/server/api/sponsorship";

/** Placeholder event day until admin sets real dates */
const EVENT_DAY = new Date("2027-03-15T00:00:00.000Z");

export const MAX_STUDENT_SLOT_BOOKINGS = 7;

export async function getOrCreateEvent(db: PrismaDbClient) {
  let event = await db.event.findFirst({
    where: { name: EVENT_NAME },
    orderBy: { id: "asc" },
  });

  if (!event) {
    event = await db.event.create({
      data: {
        name: EVENT_NAME,
        totalTables: DEFAULT_TOTAL_TABLES,
        startsAt: EVENT_DAY,
      },
    });
  }

  return event;
}

function formatSlotLabel(totalMinutes: number) {
  let hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  return `${hours}:${minutes.toString().padStart(2, "0")} ${ampm}`;
}

export function buildSlotDefinitionsForEvent(
  event: Pick<
    Event,
    | "startsAt"
    | "slotWindowStartMinutes"
    | "slotWindowEndMinutes"
    | "slotIntervalMinutes"
  >,
) {
  const day = event.startsAt ?? EVENT_DAY;
  const { year, month, day: dom } = getEasternWallParts(day);
  const slotStart = event.slotWindowStartMinutes;
  const slotEnd = event.slotWindowEndMinutes;
  const interval = event.slotIntervalMinutes;

  const slots: { label: string; startsAt: Date; endsAt: Date }[] = [];

  for (let m = slotStart; m <= slotEnd; m += interval) {
    const hour = Math.floor(m / 60);
    const minute = m % 60;
    const startsAt = easternWallTimeToUtc(year, month, dom, hour, minute);
    const endsAt = new Date(startsAt);
    endsAt.setUTCMinutes(endsAt.getUTCMinutes() + interval);
    slots.push({
      label: formatSlotLabel(m),
      startsAt,
      endsAt,
    });
  }

  return slots;
}

/** Eastern wall-clock minutes (0–1439) for matching grid rows on the event day. */
export function easternMinutesFromUtc(instant: Date) {
  const w = getEasternWallParts(instant);
  return w.hour * 60 + w.minute;
}

type SlotMapRow = {
  id: string;
  startsAt: Date;
  booking?: { registrationId: string } | null;
};

/** One DB row per template time, per company (stable id for bookings). */
export function mapCompanySlotsToTemplate<T extends SlotMapRow & { label?: string }>(
  defs: { startsAt: Date; label?: string }[],
  companySlots: T[],
  preferSlotIds?: ReadonlySet<string>,
): T[] {
  const labelToRows = new Map<string, T[]>();
  for (const slot of companySlots) {
    const label = (slot as T & { label?: string }).label;
    if (!label) continue;
    const list = labelToRows.get(label) ?? [];
    list.push(slot);
    labelToRows.set(label, list);
  }

  const ordered: T[] = [];
  for (const def of defs) {
    const targetMs = def.startsAt.getTime();
    const label = def.label;
    const exact = companySlots.filter((c) => c.startsAt.getTime() === targetMs);
    const byLabel = label ? (labelToRows.get(label) ?? []) : [];
    const pool: T[] = [];
    for (const row of exact) {
      if (!pool.some((p) => p.id === row.id)) pool.push(row);
    }
    for (const row of byLabel) {
      if (!pool.some((p) => p.id === row.id)) pool.push(row);
    }
    if (pool.length === 0) continue;

    const mine = pool.find((c) => preferSlotIds?.has(c.id));
    if (mine) {
      ordered.push(mine);
      continue;
    }
    const exactCanonical = exact[0];
    if (exactCanonical) {
      ordered.push(exactCanonical);
      continue;
    }
    const chosen = pool.find((c) => c.booking) ?? pool[0];
    if (chosen) ordered.push(chosen);
  }
  return ordered;
}

/** Align rows to template instants; move bookings off legacy “ghost” grids. */
async function reconcileCompanySlotsToTemplate(
  db: PrismaDbClient,
  eventId: string,
  companyId: string,
  defs: { label: string; startsAt: Date; endsAt: Date }[],
) {
  const templateMs = new Set(defs.map((d) => d.startsAt.getTime()));
  const labelToDef = new Map(defs.map((d) => [d.label, d]));

  let slots = await db.companyTimeSlot.findMany({
    where: { eventId, companyId },
    include: { booking: true },
  });

  const canonicalByMs = new Map<number, (typeof slots)[0]>();
  for (const slot of slots) {
    if (templateMs.has(slot.startsAt.getTime())) {
      canonicalByMs.set(slot.startsAt.getTime(), slot);
    }
  }

  for (const def of defs) {
    const ms = def.startsAt.getTime();
    if (canonicalByMs.has(ms)) continue;
    const created = await db.companyTimeSlot.create({
      data: {
        eventId,
        companyId,
        label: def.label,
        startsAt: def.startsAt,
        endsAt: def.endsAt,
        slotKind: "BOOKABLE",
      },
      include: { booking: true },
    });
    canonicalByMs.set(ms, created);
    slots.push(created);
  }

  for (const slot of slots) {
    if (templateMs.has(slot.startsAt.getTime())) continue;

    const def = labelToDef.get(slot.label);
    if (!def) {
      if (!slot.booking) {
        await db.companyTimeSlot.delete({ where: { id: slot.id } });
      }
      continue;
    }

    const canonical = canonicalByMs.get(def.startsAt.getTime());
    if (!canonical) continue;

    if (slot.booking) {
      const freshCanonical = await db.companyTimeSlot.findUnique({
        where: { id: canonical.id },
        include: { booking: true },
      });
      if (freshCanonical && !freshCanonical.booking) {
        await db.studentSlotBooking.update({
          where: { id: slot.booking.id },
          data: { slotId: freshCanonical.id },
        });
        canonicalByMs.set(def.startsAt.getTime(), {
          ...freshCanonical,
          booking: slot.booking,
        });
        await db.companyTimeSlot.deleteMany({ where: { id: slot.id } });
      }
      continue;
    }

    await db.companyTimeSlot.deleteMany({ where: { id: slot.id } });
  }
}

function canonicalSlotForTemplate<
  T extends {
    label: string;
    startsAt: Date;
    slotKind: string;
    adminBlockReason: string | null;
    id: string;
    booking?: { id: string } | null;
  },
>(companySlots: T[], def: { label: string; startsAt: Date }) {
  const defMs = def.startsAt.getTime();
  return (
    companySlots.find((s) => s.startsAt.getTime() === defMs) ??
    companySlots.find((s) => s.label === def.label)
  );
}

/** Copy event-wide breaks when every other employer already has that time blocked. */
async function syncGlobalBlocksForCompanies(
  db: PrismaDbClient,
  eventId: string,
  event: Event,
  companyIds: string[],
) {
  if (companyIds.length === 0) return;

  const defs = buildSlotDefinitionsForEvent(event);
  const allIds = (
    await db.company.findMany({
      where: { employers: { some: {} } },
      select: { id: true },
    })
  ).map((c) => c.id);

  const slots = await db.companyTimeSlot.findMany({
    where: { eventId, companyId: { in: allIds } },
    include: { booking: { select: { id: true } } },
  });
  const byCompany = new Map<string, typeof slots>();
  for (const slot of slots) {
    const list = byCompany.get(slot.companyId) ?? [];
    list.push(slot);
    byCompany.set(slot.companyId, list);
  }

  for (const companyId of companyIds) {
    const others = allIds.filter((id) => id !== companyId);
    if (others.length === 0) continue;

    const companySlots = byCompany.get(companyId) ?? [];

    for (const def of defs) {
      let blockedOthers = 0;
      let reason: string | null = null;

      for (const otherId of others) {
        const row = canonicalSlotForTemplate(
          byCompany.get(otherId) ?? [],
          def,
        );
        if (row?.slotKind === "BREAK") {
          blockedOthers++;
          if (row.adminBlockReason) reason = row.adminBlockReason;
        }
      }

      if (blockedOthers !== others.length) continue;

      const target = canonicalSlotForTemplate(companySlots, def);
      if (!target || target.slotKind === "BREAK" || target.booking) continue;

      await db.companyTimeSlot.update({
        where: { id: target.id },
        data: {
          slotKind: "BREAK",
          adminBlockReason: reason ?? "Event-wide block",
        },
      });
    }
  }
}

/** Add any template grid rows missing per company (keeps every employer in sync). */
export async function ensureCompanySlotsForEvent(
  db: PrismaDbClient,
  eventId: string,
  companyIds: string[],
  event: Event,
) {
  if (companyIds.length === 0) return;

  const defs = buildSlotDefinitionsForEvent(event);
  for (const companyId of companyIds) {
    await reconcileCompanySlotsToTemplate(db, eventId, companyId, defs);
  }
  await syncGlobalBlocksForCompanies(db, eventId, event, companyIds);
}

export async function ensureCompanySlots(
  db: PrismaDbClient,
  eventId: string,
  companyId: string,
  event: Event,
) {
  await ensureCompanySlotsForEvent(db, eventId, [companyId], event);
}