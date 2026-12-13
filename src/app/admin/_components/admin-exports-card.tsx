"use client";

import Button from "@/app/_components/button";
import { Card, H2 } from "@/app/_components/ui";
import { api } from "@/trpc/react";

export default function AdminExportsCard({ embedded }: { embedded?: boolean }) {
  const companies = api.admin.listExportCompanies.useQuery();

  const body = (
    <>
      {!embedded && <H2>Exports (CSV)</H2>}
      {embedded && (
        <h3 className="font-head text-base font-bold text-steel-dark">
          Exports (CSV)
        </h3>
      )}
      <p className={`text-sm text-steel ${embedded ? "mt-1" : "mt-1"}`}>
        Download schedules for ops and employer packets.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button href="/api/admin/export/event" size="sm">
          Full event bookings
        </Button>
      </div>
      {companies.isPending && (
        <p className="mt-3 text-sm text-steel">Loading companies…</p>
      )}
      {companies.data && companies.data.length > 0 && (
        <details className="mt-4">
          <summary className="cursor-pointer text-sm font-medium text-steel-dark">
            Per-company schedule ({companies.data.length})
          </summary>
          <ul className="mt-3 flex max-h-48 flex-col gap-1 overflow-y-auto text-sm">
            {companies.data.map((c) => (
              <li key={c.id} className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-medium text-steel-dark">{c.name}</span>
                <span className="text-steel">·</span>
                <a
                  href={`/api/admin/export/company/${c.companyId}${c.tableNumber > 1 ? `?table=${c.tableNumber}` : ""}`}
                  className="text-csa-red underline hover:no-underline"
                >
                  Schedule (CSV)
                </a>
                <span className="text-steel">·</span>
                <a
                  href={`/api/admin/export/company/${c.companyId}/resumes${c.tableNumber > 1 ? `?table=${c.tableNumber}` : ""}`}
                  className="text-csa-red underline hover:no-underline"
                >
                  Resumes (ZIP)
                </a>
              </li>
            ))}
          </ul>
        </details>
      )}
    </>
  );

  if (embedded) {
    return <div className="mt-6 border-t border-line pt-6">{body}</div>;
  }

  return <Card>{body}</Card>;
}