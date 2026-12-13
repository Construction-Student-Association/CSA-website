/** Matches company slot length in event.ts */
export const SLOT_LENGTH_MINUTES = 8;

import { getEasternWallParts } from "@/lib/event-timezone";

/** 30-minute windows for filtering (Eastern wall clock on event day). */
export const TIME_FILTER_BLOCKS = [
  {
    id: "13:00-13:30",
    label: "1:00 PM – 1:30 PM",
    startMinutes: 13 * 60 + 0,
    endMinutes: 13 * 60 + 30,
  },
  {
    id: "13:30-14:00",
    label: "1:30 PM – 2:00 PM",
    startMinutes: 13 * 60 + 30,
    endMinutes: 14 * 60 + 0,
  },
  {
    id: "14:00-14:30",
    label: "2:00 PM – 2:30 PM",
    startMinutes: 14 * 60 + 0,
    endMinutes: 14 * 60 + 30,
  },
  {
    id: "14:30-15:00",
    label: "2:30 PM – 3:00 PM",
    startMinutes: 14 * 60 + 30,
    endMinutes: 15 * 60 + 0,
  },
  {
    id: "15:00-15:30",
    label: "3:00 PM – 3:30 PM",
    startMinutes: 15 * 60 + 0,
    endMinutes: 15 * 60 + 30,
  },
  {
    id: "15:30-16:00",
    label: "3:30 PM – 4:00 PM",
    startMinutes: 15 * 60 + 30,
    endMinutes: 16 * 60 + 0,
  },
] as const;

export function easternMinutesFromMidnight(d: Date) {
  const w = getEasternWallParts(d);
  return w.hour * 60 + w.minute;
}

/** Slot overlaps the filter window (any bookable time inside the block counts). */
export function slotOverlapsWindow(
  startsAt: Date,
  endsAt: Date,
  windowStartMinutes: number,
  windowEndMinutes: number,
) {
  const start = easternMinutesFromMidnight(startsAt);
  const end = easternMinutesFromMidnight(endsAt);
  return start < windowEndMinutes && end > windowStartMinutes;
}

export function slotMatchesTimeFilters(
  startsAt: Date,
  endsAt: Date,
  activeWindowIds: string[],
) {
  if (activeWindowIds.length === 0) return true;
  return activeWindowIds.some((id) => {
    const block = TIME_FILTER_BLOCKS.find((b) => b.id === id);
    if (!block) return false;
    return slotOverlapsWindow(
      startsAt,
      endsAt,
      block.startMinutes,
      block.endMinutes,
    );
  });
}