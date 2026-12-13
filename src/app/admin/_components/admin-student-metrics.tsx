"use client";

import { Card, H2, H3 } from "@/app/_components/ui";
import { SEEKING_MAJORS } from "@/data/employer-options";
import { api } from "@/trpc/react";

export default function AdminStudentMetrics() {
  const metrics = api.admin.studentDashboardMetrics.useQuery();

  if (metrics.isPending) {
    return (
      <Card>
        <H2>Event overview</H2>
        <p className="text-steel">Loading metrics…</p>
      </Card>
    );
  }

  if (metrics.isError) {
    return (
      <Card>
        <H2>Event overview</H2>
        <p className="mt-2 text-sm text-csa-red" role="alert">
          Couldn’t load metrics: {metrics.error.message}
        </p>
      </Card>
    );
  }

  if (!metrics.data) return null;

  const m = metrics.data;
  const countByMajor = Object.fromEntries(
    m.majorBreakdown.map((row) => [row.value, row.count]),
  ) as Record<string, number>;
  const majorRows = SEEKING_MAJORS.map((major) => ({
    value: major.value,
    label: major.label,
    count: countByMajor[major.value] ?? 0,
  }));
  const maxCount = Math.max(1, ...majorRows.map((row) => row.count));
  const unknownCount = countByMajor.unknown ?? 0;

  return (
    <Card>
      <H2>Event overview</H2>
      <p className="mt-1 text-sm text-steel">
        Registration and scheduling at a glance — use student search below for
        individual records.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricTile label="Students registered" value={m.totalRegistered} />
        <MetricTile label="Employers on board" value={m.employersOnBoard} />
        <MetricTile
          label="Interview slots filled"
          value={`${m.slotFillPercent}%`}
          hint={`${m.totalBookings} / ${m.bookableSlots} bookable`}
        />
        <MetricTile
          label="Students with 0 bookings"
          value={m.studentsWithNoBookings}
        />
        <MetricTile
          label="Students at max (7) slots"
          value={m.studentsAtMaxBookings}
        />
      </div>

      <div className="mt-8">
        <H3>Registrations by major</H3>
        <ul className="mt-4 flex flex-col gap-3">
          {majorRows.map((row) => (
            <li key={row.value}>
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="min-w-0 flex-1 truncate text-steel-dark">
                  {row.label}
                </span>
                <span className="font-semibold text-steel-dark">
                  {row.count}
                </span>
              </div>
              <div
                className="mt-1 h-2 overflow-hidden rounded-full bg-mist"
                role="presentation"
              >
                <div
                  className="h-full rounded-full bg-csa-red"
                  style={{
                    width: `${(row.count / maxCount) * 100}%`,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
        {unknownCount > 0 && (
          <p className="mt-3 text-sm text-steel">
            {unknownCount} registered with major not set or unrecognized (not
            shown above).
          </p>
        )}
      </div>
    </Card>
  );
}

function MetricTile({
  label,
  value,
  hint,
}: {
  label: string;
  value: string | number;
  hint?: string;
}) {
  return (
    <div className="rounded-xl border border-line bg-mist/30 p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-steel">
        {label}
      </p>
      <p className="mt-1 font-head text-2xl font-bold text-csa-red">{value}</p>
      {hint && <p className="mt-1 text-xs text-steel">{hint}</p>}
    </div>
  );
}