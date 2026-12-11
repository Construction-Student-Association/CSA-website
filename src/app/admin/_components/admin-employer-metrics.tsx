"use client";

import { Card, H2 } from "@/app/_components/ui";
import { api } from "@/trpc/react";

export default function AdminEmployerMetrics() {
  const metrics = api.admin.employerDashboardMetrics.useQuery();

  if (metrics.isPending) {
    return (
      <Card>
        <p className="text-steel">Loading employer metrics…</p>
      </Card>
    );
  }

  if (!metrics.data) return null;

  const m = metrics.data;
  const fillPct =
    m.totalTables > 0 ? Math.round((m.tablesUsed / m.totalTables) * 100) : 0;

  return (
    <Card>
      <H2>Event overview</H2>
      <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <dt className="text-sm text-steel">Tables used</dt>
          <dd className="font-head text-2xl font-bold text-steel-dark">
            {m.tablesUsed} / {m.totalTables}{" "}
            <span className="text-base font-normal text-steel">({fillPct}%)</span>
          </dd>
        </div>
        <div>
          <dt className="text-sm text-steel">Tables remaining</dt>
          <dd className="font-head text-2xl font-bold text-steel-dark">
            {m.tablesRemaining}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-steel">Pending exec review</dt>
          <dd className="font-head text-2xl font-bold text-crimson">
            {m.pendingApprovals}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-steel">Paid sponsors</dt>
          <dd className="font-head text-2xl font-bold text-steel-dark">
            {m.paidSponsors}
          </dd>
        </div>
      </dl>
    </Card>
  );
}