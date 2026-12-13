"use client";

import { useState, useSyncExternalStore } from "react";
import Button from "@/components/button";
import { events, type CalendarEvent } from "@/data/events";

const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const monthFmt = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });
const dayFmt = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" });

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

const byDate = new Map<string, CalendarEvent[]>();
events.forEach((e) => byDate.set(e.date, [...(byDate.get(e.date) ?? []), e]));

const subscribe = () => {
  return () => undefined;
};

function monthWeeks(y: number, m: number) {
  const lead = new Date(y, m, 1).getDay();
  const count = new Date(y, m + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array<null>(lead).fill(null),
    ...Array.from({ length: count }, (_, i) => new Date(y, m, i + 1)),
  ];
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));
}

export default function Calendar() {
  // "Today" only exists in the browser; the server render would bake in the build date.
  const todayIso = useSyncExternalStore(subscribe, () => iso(new Date()), () => null);
  const [offset, setOffset] = useState(0); // months away from the current one

  if (!todayIso) {
    return <div className="min-h-[26rem] rounded-2xl border border-line bg-white" aria-busy="true" />;
  }

  const [tyRaw, tmRaw] = todayIso.split("-").map(Number);
  const ty = tyRaw ?? 1970;
  const tm = tmRaw ?? 1;
  const cursor = new Date(ty, tm - 1 + offset, 1);
  const weeks = monthWeeks(cursor.getFullYear(), cursor.getMonth());
  const monthEvents = weeks
    .flat()
    .filter((d): d is Date => d !== null)
    .flatMap((d) => (byDate.get(iso(d)) ?? []).map((e) => ({ ...e, day: d })));
  const label = monthFmt.format(cursor);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      <div className="flex items-center justify-between gap-3 bg-mist px-4 py-[0.85rem]">
        <Button variant="ghost" size="sm" onClick={() => setOffset((o) => o - 1)} aria-label="Previous month">
          ‹
        </Button>
        <h3
          className="text-center font-head text-[1.35rem] leading-[1.1] font-bold text-steel-dark"
          aria-live="polite"
        >
          {label}
        </h3>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => setOffset(0)}>
            Today
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setOffset((o) => o + 1)} aria-label="Next month">
            ›
          </Button>
        </div>
      </div>

      <table className="w-full table-fixed border-collapse">
        <caption className="sr-only">{label}</caption>
        <thead>
          <tr>
            {DOW.map((d) => (
              <th
                key={d}
                scope="col"
                className="border-b border-line py-2 font-head text-xs leading-none font-semibold tracking-[0.14em] text-muted-light uppercase"
              >
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, i) => (
            <tr key={i}>
              {week.map((d, j) => {
                const cell =
                  "h-[4.25rem] border-t border-l border-line p-[0.35rem] align-top text-[0.85rem] first:border-l-0 max-[36rem]:h-[3.25rem] max-[36rem]:p-[0.2rem] max-[36rem]:text-[0.78rem]";
                if (!d) return <td key={j} className={cell} />;
                const isToday = iso(d) === todayIso;
                const list = byDate.get(iso(d)) ?? [];
                return (
                  <td
                    key={j}
                    className={`${cell} ${isToday || list.length > 0 ? "max-[36rem]:bg-csa-red/6" : ""}`}
                  >
                    <span
                      className={`inline-grid h-[1.6rem] min-w-[1.6rem] place-items-center rounded-full font-semibold ${
                        isToday ? "bg-csa-red text-white" : ""
                      }`}
                    >
                      {d.getDate()}
                    </span>
                    {/* the list below the grid carries the details on small screens */}
                    {list.map((e) => (
                      <span
                        key={e.title + e.date}
                        className="mt-[0.2rem] block rounded-md bg-csa-red/12 px-[0.35rem] py-[0.15rem] text-[0.72rem] leading-[1.25] max-[36rem]:hidden"
                      >
                        {e.title}
                      </span>
                    ))}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="border-t border-line px-5 py-4">
        {monthEvents.length === 0 ? (
          <p className="text-muted-light">No events scheduled for {label}.</p>
        ) : (
          <ul className="list-disc space-y-[0.6rem] pl-[1.1rem]">
            {monthEvents.map((e) => (
              <li key={e.title + e.date}>
                <strong>{e.title}</strong>
                <br />
                {dayFmt.format(e.day)}
                {e.time ? ` · ${e.time}` : ""}
                {e.place ? ` · ${e.place}` : ""}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
