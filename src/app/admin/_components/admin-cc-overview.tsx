"use client";

import AdminDonutChart from "@/app/admin/_components/admin-donut-chart";
import AdminRadialBars from "@/app/admin/_components/admin-radial-bars";
import Button from "@/app/_components/button";
import { Card, H2, H3 } from "@/app/_components/ui";
import { SEEKING_MAJORS } from "@/data/employer-options";
import { api } from "@/trpc/react";

const STUDENT_COLORS = ["#e12a26", "#173a57", "#c4952a", "#6b7c86"];
const EMPLOYER_COLORS = ["#173a57", "#e12a26", "#2f6f4e", "#6b7c86"];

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
    <div className="rounded-xl border border-line bg-white/70 p-4">
      <p className="text-xs font-medium tracking-wide text-steel uppercase">
        {label}
      </p>
      <p className="mt-1 font-head text-2xl font-bold text-csa-red">{value}</p>
      {hint && <p className="mt-1 text-xs text-steel">{hint}</p>}
    </div>
  );
}

export default function AdminCcOverview() {
  const students = api.admin.studentDashboardMetrics.useQuery();
  const employers = api.admin.employerDashboardMetrics.useQuery();

  const studentSlices = (() => {
    if (!students.data) return [] as { label: string; count: number; color: string }[];
    const byValue = Object.fromEntries(
      students.data.majorBreakdown.map((r) => [r.value, r.count]),
    ) as Record<string, number>;
    const rows: { label: string; count: number; color: string }[] =
      SEEKING_MAJORS.map((m, i) => ({
        label: m.label,
        count: byValue[m.value] ?? 0,
        color: STUDENT_COLORS[i] ?? STUDENT_COLORS[STUDENT_COLORS.length - 1]!,
      }));
    const unknown = byValue.unknown ?? 0;
    if (unknown > 0) {
      rows.push({
        label: "Unknown / other",
        count: unknown,
        color: STUDENT_COLORS[STUDENT_COLORS.length - 1]!,
      });
    }
    return rows;
  })();

  const employerSlices = (() => {
    if (!employers.data) return [] as { label: string; count: number; color: string }[];
    const byValue = Object.fromEntries(
      employers.data.seekingMajorBreakdown.map((r) => [r.value, r.count]),
    ) as Record<string, number>;
    const rows: { label: string; count: number; color: string }[] =
      SEEKING_MAJORS.map((m, i) => ({
        label: m.label,
        count: byValue[m.value] ?? 0,
        color: EMPLOYER_COLORS[i] ?? EMPLOYER_COLORS[EMPLOYER_COLORS.length - 1]!,
      }));
    const unknown = byValue.unknown ?? 0;
    if (unknown > 0) {
      rows.push({
        label: "Unknown / other",
        count: unknown,
        color: EMPLOYER_COLORS[EMPLOYER_COLORS.length - 1]!,
      });
    }
    return rows;
  })();

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="border-line bg-mist/20">
          <H2>Student metrics</H2>
          <p className="mt-1 text-sm text-steel">
            Registration and interview booking health.
          </p>
          {students.isPending && (
            <p className="mt-4 text-steel">Loading…</p>
          )}
          {students.isError && (
            <p className="mt-4 text-sm text-csa-red" role="alert">
              {students.error.message}
            </p>
          )}
          {students.data && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <MetricTile
                label="Students registered"
                value={students.data.totalRegistered}
              />
              <MetricTile
                label="Slots filled"
                value={`${students.data.slotFillPercent}%`}
                hint={`${students.data.totalBookings} / ${students.data.bookableSlots} bookable`}
              />
              <MetricTile
                label="Students with 0 bookings"
                value={students.data.studentsWithNoBookings}
              />
              <MetricTile
                label="Students At max (7) slots"
                value={students.data.studentsAtMaxBookings}
              />
            </div>
          )}
          {students.data && (
            <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">
              <Button href="/api/admin/export/students" size="sm">
                Download student roster (CSV)
              </Button>
              <Button href="/api/admin/export/students/resumes" size="sm">
                Download all resumes (ZIP)
              </Button>
            </div>
          )}
        </Card>

        <Card className="border-line bg-mist/20">
          <H2>Employer metrics</H2>
          <p className="mt-1 text-sm text-steel">
            Tables, approvals, and paid sponsorships.
          </p>
          {employers.isPending && (
            <p className="mt-4 text-steel">Loading…</p>
          )}
          {employers.isError && (
            <p className="mt-4 text-sm text-csa-red" role="alert">
              {employers.error.message}
            </p>
          )}
          {employers.data && (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <MetricTile
                label="Tables used"
                value={`${employers.data.tablesUsed} / ${employers.data.totalTables}`}
                hint={`${employers.data.tablesRemaining} remaining`}
              />
              <MetricTile
                label="Paid sponsors"
                value={employers.data.paidSponsors}
              />
              <MetricTile
                label="Approved companies"
                value={employers.data.approvedCompanies}
              />
              <MetricTile
                label="Pending review"
                value={employers.data.pendingApprovals}
              />
              {employers.data.tierBreakdown && (
                <MetricTile
                  label="Companies by tier (paid)"
                  value={`Platinum: ${employers.data.tierBreakdown.PLATINUM}  ·  Gold: ${employers.data.tierBreakdown.GOLD}  ·  Silver: ${employers.data.tierBreakdown.SILVER}`}
                />
              )}
            </div>
          )}
          {employers.data && (
            <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">
              <Button href="/api/admin/export/employers" size="sm">
                Download employer roster (CSV)
              </Button>
            </div>
          )}
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <H3>Students by major</H3>
          <p className="mt-1 text-sm text-steel">
            Who registered for this event.
          </p>
          <div className="mt-5">
            {students.isPending ? (
              <p className="text-steel">Loading…</p>
            ) : (
              <AdminDonutChart
                title="Students by major"
                slices={studentSlices}
                emptyLabel="No student registrations yet."
              />
            )}
          </div>
        </Card>

        <Card>
          <H3>Majors employers are seeking</H3>
          <p className="mt-1 text-sm text-steel">
            How often each major appears in employer hiring preferences.
          </p>
          <div className="mt-5">
            {employers.isPending ? (
              <p className="text-steel">Loading…</p>
            ) : (
              <AdminRadialBars
                title="Majors employers are seeking"
                slices={employerSlices}
                emptyLabel="No employer preferences yet."
              />
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
