"use client";

import { useEffect, useState } from "react";

import Button from "@/app/_components/button";
import { formatEventTimeRange } from "@/lib/event-timezone";

export type ScheduleBooking = {
  id: string;
  slotId: string;
  companyId: string;
  companyName: string;
  label: string;
  startsAt: Date;
  endsAt: Date;
};

export type ScheduleBoardSlot = {
  id: string;
  label: string;
  startsAt: Date;
  endsAt: Date;
  isBreak?: boolean;
  isMine: boolean;
  isTaken: boolean;
};

function slotTimeRange(slot: { label: string; startsAt: Date; endsAt: Date }) {
  return formatEventTimeRange(slot.startsAt, slot.endsAt) ?? slot.label;
}

export function MyInterviewCard({
  booking,
  onRemove,
  removeDisabled,
  removeLoading,
}: {
  booking: ScheduleBooking;
  onRemove?: () => void;
  removeDisabled?: boolean;
  removeLoading?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      <div className="p-4">
        <span className="font-head text-lg font-bold leading-tight text-csa-red">
          {booking.companyName}
        </span>
        <p className="mt-2 text-sm text-steel-dark">
          <span className="inline-block rounded-full bg-[#2f9e44]/15 px-3 py-1.5 text-sm font-semibold text-[#2f9e44]">
            {booking.label} · Yours
          </span>
        </p>
        <p className="mt-2 text-sm font-medium text-steel">
          {slotTimeRange(booking)}
        </p>
        {onRemove && (
          <div className="mt-3">
            <Button
              type="button"
              size="sm"
              variant="ghost"
              disabled={removeDisabled}
              loading={removeLoading}
              onClick={onRemove}
            >
              Remove
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export function LockedInterviewCard({ booking }: { booking: ScheduleBooking }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      <div className="p-4">
        <span className="font-head text-lg font-bold leading-tight text-csa-red">
          {booking.companyName}
        </span>
        <p className="mt-2 text-sm text-steel-dark">
          <span className="inline-block rounded-full bg-mist px-3 py-1.5 text-sm font-semibold text-steel-dark">
            {booking.label}
          </span>
        </p>
        <p className="mt-2 text-sm font-medium text-steel">
          {slotTimeRange(booking)}
        </p>
      </div>
    </div>
  );
}

function SlotPill({
  slot,
  disabled,
  draftSelected,
  isLoading,
  onSelect,
}: {
  slot: ScheduleBoardSlot;
  disabled: boolean;
  draftSelected: boolean;
  isLoading: boolean;
  onSelect: () => void;
}) {
  if (slot.isBreak) {
    return (
      <span
        className="inline-block cursor-not-allowed rounded-full bg-mist px-3 py-1.5 text-sm font-medium text-steel"
        aria-disabled
      >
        {slot.label}
      </span>
    );
  }

  if (slot.isTaken && !slot.isMine) {
    return (
      <span
        className="inline-block cursor-not-allowed rounded-full bg-steel/25 px-3 py-1.5 text-sm font-medium text-steel"
        aria-disabled
      >
        {slot.label}
      </span>
    );
  }

  if (isLoading) {
    return (
      <span
        className="inline-block rounded-full bg-steel/20 px-3 py-1.5 text-sm font-semibold text-steel"
        aria-busy
      >
        Loading…
      </span>
    );
  }

  if (draftSelected) {
    const saved = slot.isMine;
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={onSelect}
        className={`inline-block rounded-full px-3 py-1.5 text-sm font-semibold text-white disabled:opacity-60 ${
          saved
            ? "bg-[#2f9e44] hover:bg-[#278a3a]"
            : "bg-csa-red hover:bg-csa-red-dark"
        }`}
      >
        {slot.label}
        {saved ? " · Yours" : " · Selected"}
      </button>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onSelect}
      className="inline-block rounded-full border-2 border-csa-red bg-white px-3 py-1.5 text-sm font-semibold text-csa-red hover:bg-csa-red hover:text-white disabled:opacity-60"
    >
      {slot.label}
    </button>
  );
}

export function CompanyInterviewCard({
  name,
  seekingLabel,
  isFull,
  hasBooking,
  slots,
  visibleSlots,
  expanded,
  onToggleExpand,
  slotError,
  isBusy,
  busySlotId,
  onSubmitSelection,
}: {
  name: string;
  seekingLabel: string;
  isFull: boolean;
  hasBooking: boolean;
  slots: ScheduleBoardSlot[];
  /** When set, only these slots are shown in the expanded panel (e.g. time filters). */
  visibleSlots?: ScheduleBoardSlot[];
  expanded: boolean;
  onToggleExpand: () => void;
  slotError?: string;
  isBusy: boolean;
  busySlotId: string | null;
  /** Pass the slot to book, or null to clear this company's booking. */
  onSubmitSelection: (slotId: string | null) => void;
}) {
  const bookable = slots.filter((s) => !s.isBreak);
  const slotsToShow = (visibleSlots ?? bookable).filter((s) => !s.isBreak);
  const mineId = slots.find((s) => s.isMine)?.id ?? null;
  const [draftSlotId, setDraftSlotId] = useState<string | null>(mineId);

  useEffect(() => {
    if (!isBusy) {
      setDraftSlotId(mineId);
    }
  }, [mineId, isBusy, expanded]);

  function selectDraft(slotId: string) {
    if (isBusy) return;
    setDraftSlotId((prev) => (prev === slotId ? null : slotId));
  }

  const dirty = draftSlotId !== mineId;

  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-white ${
        isFull && !hasBooking
          ? "border-line bg-mist/40 opacity-80"
          : "border-line"
      }`}
    >
      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={expanded}
        className="flex w-full flex-col gap-1 p-4 text-left hover:bg-mist/30"
      >
        <div className="flex items-start justify-between gap-2">
          <span
            className={`font-head text-lg font-bold leading-tight ${
              isFull && !hasBooking ? "text-steel" : "text-csa-red"
            }`}
          >
            {name}
          </span>
          <span className="shrink-0 text-steel" aria-hidden>
            {expanded ? "▾" : "▸"}
          </span>
        </div>
        <p className="text-sm text-steel">Seeking: {seekingLabel || "—"}</p>
        <p className="text-sm font-medium text-steel-dark">
          {isFull ? (
            <span className="text-steel">Full</span>
          ) : (
            <span>
              {bookable.filter((s) => !s.isTaken && !s.isMine).length} open
            </span>
          )}
          {hasBooking && (
            <span className="ml-2 text-[#2f9e44]">· You have a time</span>
          )}
        </p>
      </button>

      {expanded && (
        <div className="border-t border-line px-4 pb-4 pt-3">
          <p className="mb-2 text-sm font-semibold text-steel-dark">
            Available times for {name}
          </p>
          {slotError && (
            <p className="mb-2 text-sm text-csa-red" role="alert">
              {slotError}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {slotsToShow.length === 0 ? (
              <p className="text-sm text-steel">
                No times match your filter for this company.
              </p>
            ) : (
              slotsToShow.map((slot) => (
                <SlotPill
                  key={slot.id}
                  slot={slot}
                  disabled={isBusy}
                  draftSelected={draftSlotId === slot.id}
                  isLoading={isBusy && busySlotId === slot.id}
                  onSelect={() => selectDraft(slot.id)}
                />
              ))
            )}
          </div>
          <div className="mt-3">
            <Button
              type="button"
              size="sm"
              loading={isBusy}
              disabled={!dirty && !isBusy}
              onClick={() => onSubmitSelection(draftSlotId)}
            >
              Submit
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
