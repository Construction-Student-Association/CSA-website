"use client";

import { useState } from "react";

type PlanSlot = {
  id: string;
  label: string;
  slotKind?: "BOOKABLE" | "BREAK";
  adminBlockReason?: string | null;
  studentName: string | null;
};

type PlanCompany = {
  id: string;
  name: string;
  bookedCount: number;
  slotCount: number;
  slots: PlanSlot[];
};

export default function MasterPlanBoard({
  companies,
  loading,
}: {
  companies: PlanCompany[] | undefined;
  loading: boolean;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (loading) {
    return <p className="text-steel">Loading…</p>;
  }

  if (!companies || companies.length === 0) {
    return <p className="text-steel">No companies on the event yet.</p>;
  }

  return (
    <div className="grid max-h-[32rem] grid-cols-1 gap-4 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3">
      {companies.map((company) => {
        const expanded = expandedId === company.id;
        return (
          <div
            key={company.id}
            className="overflow-hidden rounded-2xl border border-line bg-white"
          >
            <button
              type="button"
              onClick={() =>
                setExpandedId((id) => (id === company.id ? null : company.id))
              }
              className="flex w-full flex-col gap-1 p-4 text-left hover:bg-mist/30"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-head text-lg font-bold leading-tight text-csa-red">
                  {company.name}
                </span>
                <span className="text-steel" aria-hidden>
                  {expanded ? "▾" : "▸"}
                </span>
              </div>
              <p className="text-sm text-steel">
                {company.bookedCount} interviews booked · {company.slotCount}{" "}
                grid rows
              </p>
            </button>
            {expanded && (
              <div className="max-h-56 overflow-y-auto border-t border-line px-4 pb-4 pt-3">
                <ul className="flex flex-col gap-1.5 text-sm">
                  {company.slots.map((slot) => (
                    <li
                      key={slot.id}
                      className="flex flex-wrap justify-between gap-2 border-b border-line/50 py-1 last:border-0"
                    >
                      <span className="font-medium text-steel-dark">
                        {slot.label}
                        {slot.slotKind === "BREAK" && (
                          <span
                            className="ml-1 font-normal text-steel"
                            title={slot.adminBlockReason ?? undefined}
                          >
                            (blocked
                            {slot.adminBlockReason
                              ? `: ${slot.adminBlockReason}`
                              : ""}
                            )
                          </span>
                        )}
                      </span>
                      <span
                        className={
                          slot.studentName
                            ? "text-steel-dark"
                            : "text-steel"
                        }
                      >
                        {slot.slotKind === "BREAK"
                          ? "—"
                          : (slot.studentName ?? "—")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}