"use client";

import { keepPreviousData } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";

import StudentProfileForm from "@/app/construction-connections/student/student-profile-form";

import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, H3, Section, textLink } from "@/app/_components/ui";
import { SEEKING_MAJORS } from "@/data/employer-options";
import {
  slotMatchesTimeFilters,
  TIME_FILTER_BLOCKS,
} from "@/data/student-schedule-filters";
import { api } from "@/trpc/react";

type BoardSlot = {
  id: string;
  label: string;
  startsAt: Date;
  endsAt: Date;
  isBreak?: boolean;
  isMine: boolean;
  isTaken: boolean;
};

type BoardCompany = {
  id: string;
  name: string;
  seekingMajors: string[];
  seekingLabel: string;
  openSlotCount: number;
  isFull: boolean;
  slots: BoardSlot[];
};

type MyBooking = {
  id: string;
  slotId: string;
  companyId: string;
  companyName: string;
  label: string;
  startsAt: Date;
};

function companyMatchesMajors(
  company: BoardCompany,
  activeMajorValues: string[],
) {
  if (activeMajorValues.length === 0) return true;
  if (company.seekingMajors.length === 0) return false;
  return company.seekingMajors.some((m) => activeMajorValues.includes(m));
}

function companyMatchesTimeWindows(
  company: BoardCompany,
  activeTimeWindowIds: string[],
) {
  if (activeTimeWindowIds.length === 0) return true;
  return company.slots.some((s) =>
    slotMatchesTimeFilters(s.startsAt, s.endsAt, activeTimeWindowIds),
  );
}

function SlotPill({
  slot,
  disabled,
  onToggle,
}: {
  slot: BoardSlot;
  disabled: boolean;
  onToggle: () => void;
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

  if (slot.isTaken) {
    return (
      <span
        className="inline-block cursor-not-allowed rounded-full bg-steel/25 px-3 py-1.5 text-sm font-medium text-steel"
        aria-disabled
      >
        {slot.label}
      </span>
    );
  }

  if (slot.isMine) {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={onToggle}
        className="inline-block rounded-full bg-[#2f9e44] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#278a3a] disabled:opacity-60"
      >
        {slot.label} · Yours
      </button>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onToggle}
      className="inline-block rounded-full border-2 border-csa-red bg-white px-3 py-1.5 text-sm font-semibold text-csa-red hover:bg-csa-red hover:text-white disabled:opacity-60"
    >
      {slot.label}
    </button>
  );
}

function CompanyAccordionCard({
  company,
  activeTimeWindows,
  expanded,
  slotError,
  isBusy,
  onToggleExpand,
  onToggleSlot,
}: {
  company: BoardCompany;
  activeTimeWindows: string[];
  expanded: boolean;
  slotError?: string;
  isBusy: boolean;
  onToggleExpand: () => void;
  onToggleSlot: (slotId: string) => void;
}) {
  const visibleSlots = company.slots.filter((s) =>
    slotMatchesTimeFilters(s.startsAt, s.endsAt, activeTimeWindows),
  );
  const hasBooking = company.slots.some((s) => s.isMine);

  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-white ${
        company.isFull && !hasBooking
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
              company.isFull && !hasBooking ? "text-steel" : "text-csa-red"
            }`}
          >
            {company.name}
          </span>
          <span className="shrink-0 text-steel" aria-hidden>
            {expanded ? "▾" : "▸"}
          </span>
        </div>
        <p className="text-sm text-steel">
          Seeking: {company.seekingLabel || "—"}
        </p>
        <p className="text-sm font-medium text-steel-dark">
          {company.isFull ? (
            <span className="text-steel">Full</span>
          ) : (
            <span>{company.openSlotCount} open</span>
          )}
          {hasBooking && (
            <span className="ml-2 text-[#2f9e44]">· You have a time</span>
          )}
        </p>
      </button>

      {expanded && (
        <div className="border-t border-line px-4 pb-4 pt-3">
          <p className="mb-2 text-sm font-semibold text-steel-dark">
            Available times for {company.name}
          </p>
          {slotError && (
            <p className="mb-2 text-sm text-csa-red" role="alert">
              {slotError}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {visibleSlots.length === 0 ? (
              <p className="text-sm text-steel">
                No times match your filter for this company.
              </p>
            ) : (
              visibleSlots.map((slot) => (
                <SlotPill
                  key={slot.id}
                  slot={slot}
                  disabled={isBusy}
                  onToggle={() => onToggleSlot(slot.id)}
                />
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function StudentSchedulePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isEdit = searchParams.get("edit") === "1";

  const { data: session, status } = useSession();
  const utils = api.useUtils();
  const userId = session?.user?.id;

  const clearEditParam = () => {
    router.replace("/construction-connections/student/schedule");
  };

  const [slotErrors, setSlotErrors] = useState<Record<string, string>>({});
  const [companySearch, setCompanySearch] = useState("");
  const [pendingTimeWindows, setPendingTimeWindows] = useState<string[]>([]);
  const [activeTimeWindows, setActiveTimeWindows] = useState<string[]>([]);
  const [pendingMajors, setPendingMajors] = useState<string[]>([]);
  const [activeMajors, setActiveMajors] = useState<string[]>([]);
  const [expandedCompanyId, setExpandedCompanyId] = useState<string | null>(
    null,
  );

  const isStudent =
    status === "authenticated" && session?.user?.role === "STUDENT";

  const registrationPage = api.student.getRegistrationPage.useQuery(undefined, {
    enabled: isStudent && !!userId,
  });

  const hasEventRegistration = Boolean(registrationPage.data?.registration);
  const showProfileForm = isEdit || (hasEventRegistration === false && registrationPage.isSuccess);

  useEffect(() => {
    if (!userId) return;
    void utils.student.getScheduleBoard.invalidate();
    void utils.student.getRegistrationPage.invalidate();
  }, [userId, utils]);

  const board = api.student.getScheduleBoard.useQuery(undefined, {
    enabled: isStudent && !!userId && hasEventRegistration && !isEdit,
    refetchInterval: 10_000,
    staleTime: 5_000,
    placeholderData: keepPreviousData,
  });

  const companies = useMemo(
    () => (board.data?.companies ?? []) as BoardCompany[],
    [board.data?.companies],
  );

  const slotToCompanyId = useMemo(() => {
    const map = new Map<string, string>();
    for (const company of companies) {
      for (const slot of company.slots) {
        map.set(slot.id, company.id);
      }
    }
    return map;
  }, [companies]);

  const toggle = api.student.toggleSlotBooking.useMutation({
    onSuccess: () => {
      void utils.student.getScheduleBoard.invalidate();
    },
    onSettled: () => {
      void utils.student.getScheduleBoard.invalidate();
    },
    onError: (err: { message: string }, { slotId }: { slotId: string }) => {
      const companyId = slotToCompanyId.get(slotId);
      if (!companyId) return;
      setSlotErrors((prev) => ({ ...prev, [companyId]: err.message }));
      setExpandedCompanyId(companyId);
    },
  });

  const handleToggleSlot = useCallback(
    (slotId: string) => {
      const companyId = slotToCompanyId.get(slotId);
      if (companyId) {
        setSlotErrors((prev) => {
          if (!prev[companyId]) return prev;
          const next = { ...prev };
          delete next[companyId];
          return next;
        });
      }
      toggle.mutate({ slotId });
    },
    [slotToCompanyId, toggle],
  );

  const busyCompanyId =
    toggle.isPending && toggle.variables
      ? (slotToCompanyId.get(toggle.variables.slotId) ?? null)
      : null;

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

  useEffect(() => {
    if (
      expandedCompanyId &&
      !filteredCompanies.some((c) => c.id === expandedCompanyId)
    ) {
      setExpandedCompanyId(null);
    }
  }, [filteredCompanies, expandedCompanyId]);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/construction-connections/student/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated" && session?.user?.role === "EMPLOYER") {
      router.replace("/construction-connections/employer/dashboard");
    }
  }, [status, session?.user?.role, router]);

  const initialLoading =
    status === "loading" ||
    (isStudent && registrationPage.isPending) ||
    (isStudent &&
      hasEventRegistration &&
      !isEdit &&
      board.isPending &&
      !board.data);

  if (initialLoading) {
    return (
      <>
        <PageHero title="Company schedule" />
        <Section>
          <Card>Loading…</Card>
        </Section>
      </>
    );
  }

  if (showProfileForm) {
    return (
      <>
        <PageHero
          title={isEdit ? "Edit your information" : "Company schedule"}
        />
        <StudentProfileForm
          mode={isEdit ? "edit" : "register"}
          onDone={clearEditParam}
        />
      </>
    );
  }

  if (board.isError) {
    return (
      <>
        <PageHero title="Company schedule" />
        <Section>
          <Card>
            <p className="mb-4 text-csa-red">{board.error.message}</p>
            <Button href="/construction-connections/student/login">
              Student login
            </Button>
          </Card>
        </Section>
      </>
    );
  }

  if (!board.data) {
    return null;
  }

  const data = board.data;
  const myBookings: MyBooking[] = data.myBookings ?? [];

  return (
    <>
      <PageHero title="Company schedule" />
      <Section className="flex max-w-6xl flex-col gap-5">
        <Card>
          <H2>
            Listing {companies.length} Employer
            {companies.length === 1 ? "" : "s"}
          </H2>
          <p className="text-steel">
            Selected <strong>{data.myBookingCount}</strong> of{" "}
            <strong>{data.maxSlots}</strong> time slots. One slot per company. You cannot book the same time with two companies.
          </p>
          <div className="mt-4">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() =>
                router.push("/construction-connections/student/schedule?edit=1")
              }
            >
              Edit your information
            </Button>
          </div>
        </Card>

        {myBookings.length > 0 && (
          <Card>
            <H3>Your selections</H3>
            <ul className="divide-y divide-line">
              {myBookings.map((b) => (
                <li
                  key={b.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-2"
                >
                  <span className="text-steel-dark">
                    <strong>{b.companyName}</strong> · {b.label}
                  </span>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    disabled={busyCompanyId === b.companyId}
                    onClick={() => handleToggleSlot(b.slotId)}
                  >
                    Remove
                  </Button>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {companies.length === 0 ? (
          <Card>
            <p className="mb-4 text-steel">
              No employers are registered yet. Check back after companies sign up
              for the event.
            </p>
            <Button href="/construction-connections">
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

              <label className="mb-6 flex flex-col gap-1">
                Search companies
                <input
                  type="search"
                  value={companySearch}
                  onChange={(e) => setCompanySearch(e.target.value)}
                  placeholder="Company name…"
                  className="max-w-md rounded border border-steel px-3 py-2"
                />
              </label>

              {filteredCompanies.length === 0 ? (
                <p className="text-sm text-steel">
                  No companies match your search or time filter. Try clearing
                  filters.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredCompanies.map((company) => (
                    <CompanyAccordionCard
                      key={company.id}
                      company={company}
                      activeTimeWindows={activeTimeWindows}
                      expanded={expandedCompanyId === company.id}
                      slotError={slotErrors[company.id]}
                      isBusy={busyCompanyId === company.id}
                      onToggleExpand={() =>
                        setExpandedCompanyId((id) =>
                          id === company.id ? null : company.id,
                        )
                      }
                      onToggleSlot={handleToggleSlot}
                    />
                  ))}
                </div>
              )}
            </Card>
          </>
        )}
      </Section>
    </>
  );
}

export default function StudentScheduleRoute() {
  return (
    <Suspense
      fallback={
        <>
          <PageHero title="Company schedule" />
          <Section>
            <Card>Loading…</Card>
          </Section>
        </>
      }
    >
      <StudentSchedulePage />
    </Suspense>
  );
}