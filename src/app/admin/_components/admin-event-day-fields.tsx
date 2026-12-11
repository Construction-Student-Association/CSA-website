"use client";

import EasternDateTimeFields from "@/app/admin/_components/eastern-datetime-fields";
import Button from "@/app/_components/button";
import { H3 } from "@/app/_components/ui";

export type SharedEventFormState = {
  eventStartDate: string;
  eventStartTime: string;
  eventEndDate: string;
  eventEndTime: string;
  slotStart: string;
  slotEnd: string;
  interval: number;
};

type EventDayProps = {
  startsAt: Date | null;
  endsAt: Date | null;
  form: SharedEventFormState;
  onFormChange: (next: SharedEventFormState) => void;
  onSave: () => void;
  savePending: boolean;
};

export function AdminEventDayFields({
  startsAt,
  endsAt,
  form,
  onFormChange,
  onSave,
  savePending,
}: EventDayProps) {
  return (
    <>
      <H3>Event day</H3>
      <p className="text-sm text-steel">
        These dates apply to the whole event.
      </p>
      <EasternDateTimeFields
        label="Event day starts"
        utcValue={startsAt}
        date={form.eventStartDate}
        time={form.eventStartTime}
        onChange={({ date, time }) =>
          onFormChange({
            ...form,
            eventStartDate: date,
            eventStartTime: time,
          })
        }
      />
      <EasternDateTimeFields
        label="Event day ends"
        utcValue={endsAt}
        date={form.eventEndDate}
        time={form.eventEndTime}
        onChange={({ date, time }) =>
          onFormChange({
            ...form,
            eventEndDate: date,
            eventEndTime: time,
          })
        }
      />
      <Button
        type="button"
        size="sm"
        disabled={savePending}
        onClick={onSave}
      >
        Save event settings
      </Button>
    </>
  );
}

export function AdminSlotTemplateFields({
  form,
  onFormChange,
  onSave,
  savePending,
}: {
  form: SharedEventFormState;
  onFormChange: (next: SharedEventFormState) => void;
  onSave: () => void;
  savePending: boolean;
}) {
  return (
    <>
      <H3>Interview slot template</H3>
      <label className="flex flex-col gap-1 text-sm">
        Daily window start (ET)
        <input
          type="time"
          value={form.slotStart}
          onChange={(e) =>
            onFormChange({ ...form, slotStart: e.target.value })
          }
          className="admin-scroll-time max-h-32 min-h-11 rounded border border-steel px-3 py-2"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Daily window end (ET)
        <input
          type="time"
          value={form.slotEnd}
          onChange={(e) =>
            onFormChange({ ...form, slotEnd: e.target.value })
          }
          className="admin-scroll-time max-h-32 min-h-11 rounded border border-steel px-3 py-2"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Slot interval (minutes)
        <input
          type="number"
          min={5}
          max={60}
          value={form.interval}
          onChange={(e) =>
            onFormChange({
              ...form,
              interval: Number(e.target.value),
            })
          }
          className="rounded border border-steel px-3 py-2"
        />
      </label>
      <Button
        type="button"
        size="sm"
        disabled={savePending}
        onClick={onSave}
      >
        Save slot template
      </Button>
    </>
  );
}