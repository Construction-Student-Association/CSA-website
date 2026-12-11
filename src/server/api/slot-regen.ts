import type { Event } from "../../../generated/prisma";
import {
  buildSlotDefinitionsForEvent,
  ensureCompanySlotsForEvent,
  type PrismaDbClient,
} from "@/server/api/event";

export type SlotRegenPlan = {
  strategy: "none" | "extend" | "full_regen";
  reason: string;
  newSlotCount: number;
  bookingCount: number;
};

export async function planSlotTemplateSync(
  db: PrismaDbClient,
  event: Event,
  previous: Pick<
    Event,
    "slotWindowStartMinutes" | "slotWindowEndMinutes" | "slotIntervalMinutes"
  >,
): Promise<SlotRegenPlan> {
  const bookingCount = await db.studentSlotBooking.count({
    where: { slot: { eventId: event.id } },
  });

  const intervalChanged =
    event.slotIntervalMinutes !== previous.slotIntervalMinutes;
  const startMovedLater =
    event.slotWindowStartMinutes > previous.slotWindowStartMinutes;
  const endMovedEarlier =
    event.slotWindowEndMinutes < previous.slotWindowEndMinutes;

  const defs = buildSlotDefinitionsForEvent(event);

  if (intervalChanged || startMovedLater || endMovedEarlier) {
    return {
      strategy: "full_regen",
      reason:
        "Interval changed or the daily window shrank — existing bookings may no longer align.",
      newSlotCount: defs.length,
      bookingCount,
    };
  }

  const endExtended =
    event.slotWindowEndMinutes > previous.slotWindowEndMinutes;
  const startExtended =
    event.slotWindowStartMinutes < previous.slotWindowStartMinutes;

  if (endExtended || startExtended) {
    return {
      strategy: "extend",
      reason:
        "Window was extended — new empty slots can be added without removing bookings.",
      newSlotCount: defs.length,
      bookingCount,
    };
  }

  return {
    strategy: "none",
    reason: "No grid change detected.",
    newSlotCount: defs.length,
    bookingCount,
  };
}

/** Add missing template slots for every company; does not delete extras. */
export async function extendCompanySlotsToMatchTemplate(
  db: PrismaDbClient,
  event: Event,
  companyIds: string[],
) {
  const before = await db.companyTimeSlot.count({
    where: { eventId: event.id, companyId: { in: companyIds } },
  });
  await ensureCompanySlotsForEvent(db, event.id, companyIds, event);
  const after = await db.companyTimeSlot.count({
    where: { eventId: event.id, companyId: { in: companyIds } },
  });
  return { added: Math.max(0, after - before) };
}