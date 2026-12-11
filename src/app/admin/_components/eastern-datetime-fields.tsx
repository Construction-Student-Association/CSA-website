"use client";

import {
  easternDateAndTimeToUtc,
  utcToEasternDateInput,
  utcToEasternTimeInput,
} from "@/lib/event-timezone";

type EasternDateTimeFieldsProps = {
  label: string;
  utcValue: Date | null | undefined;
  date: string;
  time: string;
  onChange: (next: { date: string; time: string }) => void;
};

export function easternPartsFromUtc(d: Date | null | undefined) {
  if (!d) return { date: "", time: "" };
  return {
    date: utcToEasternDateInput(d),
    time: utcToEasternTimeInput(d),
  };
}

export function utcFromEasternParts(date: string, time: string) {
  if (!date || !time) return null;
  return easternDateAndTimeToUtc(date, time);
}

export default function EasternDateTimeFields({
  label,
  date,
  time,
  onChange,
}: EasternDateTimeFieldsProps) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-sm font-medium text-steel-dark">{label}</legend>
      <div className="flex flex-wrap gap-3">
        <label className="flex flex-col gap-1 text-sm">
          Date
          <input
            type="date"
            value={date}
            onChange={(e) => onChange({ date: e.target.value, time })}
            className="rounded border border-steel px-3 py-2"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Time (scroll to adjust)
          <input
            type="time"
            value={time}
            onChange={(e) => onChange({ date, time: e.target.value })}
            className="admin-scroll-time max-h-32 min-h-11 min-w-[8.5rem] rounded border border-steel px-3 py-2"
          />
        </label>
      </div>
      <p className="text-xs text-steel">Eastern Time (ET), adjusts for daylight saving.</p>
    </fieldset>
  );
}