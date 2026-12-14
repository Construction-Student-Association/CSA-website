"use client";

import { useEffect, useMemo, useState } from "react";

import Button from "@/app/_components/button";
import { Card, H2, H3, Section, textLink } from "@/app/_components/ui";
import { SEEKING_MAJORS } from "@/data/employer-options";
import {
  slotMatchesTimeFilters,
  TIME_FILTER_BLOCKS,
} from "@/data/student-schedule-filters";
import {
  CompanyInterviewCard,
  MyInterviewCard,
  type ScheduleBoardSlot,
  type ScheduleBooking,
} from "@/app/construction-connections/student/_components/student-schedule-cards";

export type ScheduleBoardCompany = {
  id: string;
  name: string;
  seekingMajors: string[];
  seekingLabel: string;
  openSlotCount: number;
  isFull: boolean;
  slots: ScheduleBoardSlot[];
};

function companyMatchesMajors(
  company: ScheduleBoardCompany,
  activeMajorValues: string[],
) {
  if (activeMajorValues.length === 0) return true;
  if (company.seekingMajors.length === 0) return false;
  return company.seekingMajors.some((m) => activeMajorValues.includes(m));
}

function isBookableOpenSlot(slot: ScheduleBoardSlot) {
  return !slot.isBreak && !slot.isTaken;
}

function companyMatchesTimeWindows(
  company: ScheduleBoardCompany,
  activeTimeWindowIds: string[],
) {
  if (activeTimeWindowIds.length === 0) return true;
  return company.slots.some(
    (s) =>
      isBookableOpenSlot(s) &&
      slotMatchesTimeFilters(s.startsAt, s.endsAt, activeTimeWindowIds),
  );
}

function visibleSlotsForCompany(
  company: ScheduleBoardCompany,
  activeTimeWindowIds: string[],
) {
  return company.slots.filter((s) =>
    slotMatchesTimeFilters(s.startsAt, s.endsAt, activeTimeWindowIds),
  );
}

type Props = {
  employerCount: number;
  maxSlots: number;
  bookingCount: number;
  bookings: ScheduleBooking[];
  companies: ScheduleBoardCompany[];
  onEditProfile: () => void;
  onToggleSlot: (slotId: string) => void;
  onSubmitCompanySelection: (
    companyId: string,
    slotId: string | null,
  ) => void;
  slotErrors: Record<string, string>;
  busyCompanyId: string | null;
  busySlotId: string | null;
};

export default function StudentScheduleBoard({
  employerCount,
  maxSlots,
  bookingCount,
  bookings,
  companies,
  onEditProfile,
  onToggleSlot,
  onSubmitCompanySelection,
  slotErrors,
  busyCompanyId,
  busySlotId,
}: Props) {
  const [companySearch, setCompanySearch] = useState("");
  const [pendingTimeWindows, setPendingTimeWindows] = useState<string[]>([]);
  const [activeTimeWindows, setActiveTimeWindows] = useState<string[]>([]);
  const [pendingMajors, setPendingMajors] = useState<string[]>([]);
  const [activeMajors, setActiveMajors] = useState<string[]>([]);
  const [expandedCompanyIds, setExpandedCompanyIds] = useState<Set<string>>(
    () => new Set(),
  );

  useEffect(() => {
    const errored = Object.keys(slotErrors);
    if (errored.length === 0) return;
    setExpandedCompanyIds((prev) => {
      const next = new Set(prev);
      for (const id of errored) next.add(id);
      return next;
    });
  }, [slotErrors]);

  const searchLower = companySearch.trim().toLowerCase();

  const filteredCompanies = useMemo(() => {
    return companies.filter((c) => {
      if (searchLower && !c.name.toLowerCase().includes(searchLower)) {
        return false;
      }
      if (!companyMatchesMajors(c, activeMajors)) return false;
      return companyMatchesTimeWindows(c, activeTimeWindows);
    });
  }, [companies, searchLower, activeMajors, activeTimeWindows]);

  useEffect(() => {
    const visible = new Set(filteredCompanies.map((c) => c.id));
    setExpandedCompanyIds((prev) => {
      let changed = false;
      const next = new Set<string>();
      for (const id of prev) {
        if (visible.has(id)) next.add(id);
        else changed = true;
      }
      return changed ? next : prev;
    });
  }, [filteredCompanies]);

  const filtersActive =
    activeTimeWindows.length > 0 || activeMajors.length > 0;

  function applyFilters() {
    setActiveTimeWindows([...pendingTimeWindows]);
    setActiveMajors([...pendingMajors]);
  }

  function clearFilters() {
    setPendingTimeWindows([]);
    setActiveTimeWindows([]);
    setPendingMajors([]);
    setActiveMajors([]);
  }

  function toggleCompanyExpanded(companyId: string) {
    setExpandedCompanyIds((prev) => {
      const next = new Set(prev);
      if (next.has(companyId)) next.delete(companyId);
      else next.add(companyId);
      return next;
    });
  }

  return (
    <Section className="flex max-w-6xl flex-col gap-5">
      <Card>
        <H2>Your Construction Connections schedule</H2>
        <p className="text-steel">
          Book up to <strong>{maxSlots}</strong> interviews with{" "}
          <strong>{employerCount}</strong> interview table
          {employerCount === 1 ? "" : "s"}. One slot per table; you cannot book
          two slots on the same table (platinum sponsors may appear twice as
          Table 1 and Table 2). You cannot
          book the same time with two companies. You have{" "}
          <strong>{bookingCount}</strong> selected.
        </p>
        <div className="mt-4">
          <Button type="button" variant="ghost" size="sm" onClick={onEditProfile}>
            Edit your information
          </Button>
        </div>
      </Card>

      {bookings.length > 0 && (
        <Card>
          <H3>Your interviews</H3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bookings.map((b) => (
              <MyInterviewCard
                key={b.id}
                booking={b}
                onRemove={() => onToggleSlot(b.slotId)}
                removeDisabled={busyCompanyId !== null}
                removeLoading={busySlotId === b.slotId}
              />
            ))}
          </div>
        </Card>
      )}

      {companies.length === 0 ? (
        <Card>
          <p className="text-steel">
            No employers are registered yet. Check back after companies sign up
            for the event.
          </p>
          <Button href="/construction-connections" className="mt-4">
            Back to Construction Connections
          </Button>
        </Card>
      ) : (
        <>
          <Card>
            <H3>
              Filters{" "}
              <span className="font-normal text-slate-500">(optional)</span>
            </H3>

            <fieldset className="mt-4">
              <legend className="text-sm font-semibold text-steel-dark">
                Time
              </legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {TIME_FILTER_BLOCKS.map((block) => (
                  <label key={block.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={pendingTimeWindows.includes(block.id)}
                      onChange={(e) => {
                        setPendingTimeWindows((prev) =>
                          e.target.checked
                            ? [...prev, block.id]
                            : prev.filter((id) => id !== block.id),
                        );
                      }}
                    />
                    <span className="text-sm">{block.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-4">
              <legend className="text-sm font-semibold text-steel-dark">
                Major
              </legend>
              <div className="mt-2 flex flex-col gap-2">
                {SEEKING_MAJORS.map((m) => (
                  <label key={m.value} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={pendingMajors.includes(m.value)}
                      onChange={(e) => {
                        setPendingMajors((prev) =>
                          e.target.checked
                            ? [...prev, m.value]
                            : prev.filter((id) => id !== m.value),
                        );
                      }}
                    />
                    <span className="text-sm">{m.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-4">
              <Button type="button" onClick={applyFilters}>
                Filter
              </Button>
              {filtersActive && (
                <button
                  type="button"
                  className={`ml-4 ${textLink}`}
                  onClick={clearFilters}
                >
                  Clear filters
                </button>
              )}
            </div>
          </Card>

          <Card>
            <H3>Available employers</H3>
            <p className="mb-4 text-sm text-steel">
              Search or filter, then open a company card to book a slot.
            </p>

            <label className="mb-6 flex max-w-md flex-col gap-1">
              Search companies
              <input
                type="search"
                value={companySearch}
                onChange={(e) => setCompanySearch(e.target.value)}
                placeholder="Company name…"
                className="rounded border border-steel px-3 py-2"
              />
            </label>

            {filteredCompanies.length === 0 ? (
              <p className="text-sm text-steel">
                No companies match your search or filters. Try clearing filters.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCompanies.map((company) => (
                  <CompanyInterviewCard
                    key={company.id}
                    name={company.name}
                    seekingLabel={company.seekingLabel}
                    isFull={company.isFull}
                    hasBooking={company.slots.some((s) => s.isMine)}
                    slots={company.slots}
                    visibleSlots={visibleSlotsForCompany(
                      company,
                      activeTimeWindows,
                    )}
                    expanded={expandedCompanyIds.has(company.id)}
                    onToggleExpand={() => toggleCompanyExpanded(company.id)}
                    slotError={slotErrors[company.id]}
                    isBusy={busyCompanyId === company.id}
                    busySlotId={
                      busyCompanyId === company.id ? busySlotId : null
                    }
                    onSubmitSelection={(slotId) =>
                      onSubmitCompanySelection(company.id, slotId)
                    }
                  />
                ))}
              </div>
            )}
          </Card>
        </>
      )}
    </Section>
  );
}