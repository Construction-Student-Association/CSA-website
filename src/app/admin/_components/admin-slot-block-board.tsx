"use client";

import { useMemo, useState } from "react";

import Button from "@/app/_components/button";
import { H3 } from "@/app/_components/ui";
import { api } from "@/trpc/react";

type BoardSlot = {
  id: string;
  label: string;
  startsAt: Date;
  isBlocked: boolean;
  adminBlockReason: string | null;
  isBooked: boolean;
  studentName: string | null;
};

type ActiveBlock = {
  startsAtMs: number;
  label: string;
  adminBlockReason: string | null;
  blockedCompanyCount: number;
  companyCount: number;
};

type TemplateTime = {
  startsAtMs: number;
  label: string;
};

function BlockPill({
  label,
  reason,
  coverage,
  selected,
  onToggle,
}: {
  label: string;
  reason: string | null;
  coverage: string | null;
  selected: boolean;
  onToggle: () => void;
}) {
  const title = [
    reason ? `Blocked: ${reason}` : "Blocked time",
    coverage,
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <button
      type="button"
      title={title}
      onClick={onToggle}
      className={`inline-block rounded-full bg-mist px-3 py-1.5 text-sm font-medium text-steel ${
        selected
          ? "ring-2 ring-steel-dark ring-offset-1"
          : "hover:ring-1 hover:ring-steel"
      }`}
    >
      {label}
    </button>
  );
}

function PickTimePill({
  label,
  selected,
  disabled,
  onToggle,
}: {
  label: string;
  selected: boolean;
  disabled?: boolean;
  onToggle: () => void;
}) {
  if (disabled) {
    return (
      <span className="inline-block cursor-not-allowed rounded-full bg-mist/60 px-3 py-1.5 text-sm text-steel/70">
        {label}
      </span>
    );
  }
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`inline-block rounded-full border-2 px-3 py-1.5 text-sm font-semibold ${
        selected
          ? "border-steel-dark bg-steel/15 text-steel-dark ring-2 ring-steel-dark ring-offset-1"
          : "border-csa-red bg-white text-csa-red hover:bg-csa-red hover:text-white"
      }`}
    >
      {label}
    </button>
  );
}

function EmployerSlotPill({
  slot,
  selected,
  onToggle,
}: {
  slot: BoardSlot;
  selected: boolean;
  onToggle: () => void;
}) {
  if (slot.isBlocked) {
    return (
      <button
        type="button"
        title={
          slot.adminBlockReason
            ? `Blocked: ${slot.adminBlockReason}`
            : "Blocked"
        }
        onClick={onToggle}
        className={`inline-block rounded-full bg-mist px-3 py-1.5 text-sm font-medium text-steel ${
          selected
            ? "ring-2 ring-steel-dark ring-offset-1"
            : "hover:ring-1 hover:ring-steel"
        }`}
      >
        {slot.label}
      </button>
    );
  }

  if (slot.isBooked) {
    return (
      <span
        title={slot.studentName ? `Booked: ${slot.studentName}` : "Booked"}
        className="inline-block rounded-full bg-steel/25 px-3 py-1.5 text-sm font-medium text-steel"
      >
        {slot.label}
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`inline-block rounded-full border-2 px-3 py-1.5 text-sm font-semibold ${
        selected
          ? "border-steel-dark bg-steel/15 text-steel-dark ring-2 ring-steel-dark ring-offset-1"
          : "border-csa-red bg-white text-csa-red hover:bg-csa-red hover:text-white"
      }`}
    >
      {slot.label}
    </button>
  );
}

export default function AdminSlotBlockBoard() {
  const utils = api.useUtils();

  const [employerMode, setEmployerMode] = useState(false);
  const [addBlockMode, setAddBlockMode] = useState(false);
  const [companyQuery, setCompanyQuery] = useState("");
  const [expandedCompanyIds, setExpandedCompanyIds] = useState<Set<string>>(
    () => new Set(),
  );

  const [selectedBlockTimes, setSelectedBlockTimes] = useState<Set<number>>(
    new Set(),
  );
  const [pickerTimes, setPickerTimes] = useState<Set<number>>(new Set());
  const [selectedSlotIds, setSelectedSlotIds] = useState<Set<string>>(new Set());
  const [reason, setReason] = useState("");
  const [actionError, setActionError] = useState<string | null>(null);

  const blocksQuery = api.admin.adminGlobalTimeBlocks.useQuery(undefined, {
    enabled: !employerMode,
  });
  const board = api.admin.adminSchedulingBoard.useQuery(undefined, {
    enabled: employerMode,
    retry: 1,
  });

  const invalidate = async () => {
    await utils.admin.adminGlobalTimeBlocks.invalidate();
    await utils.admin.adminSchedulingBoard.invalidate();
    await utils.admin.masterPlanBoard.invalidate();
    await utils.student.getScheduleBoard.invalidate();
  };

  const applyGlobal = api.admin.applyGlobalTimeBlocks.useMutation({
    onSuccess: async () => {
      await invalidate();
      setPickerTimes(new Set());
      setReason("");
      setAddBlockMode(false);
      setActionError(null);
    },
    onError: (e) => setActionError(e.message),
  });

  const removeGlobal = api.admin.removeGlobalTimeBlocks.useMutation({
    onSuccess: async () => {
      await invalidate();
      setSelectedBlockTimes(new Set());
      setActionError(null);
    },
    onError: (e) => setActionError(e.message),
  });

  const applyEmployer = api.admin.applyEmployerSlotBlocks.useMutation({
    onSuccess: async () => {
      await invalidate();
      setSelectedSlotIds(new Set());
      setReason("");
      setActionError(null);
    },
    onError: (e) => setActionError(e.message),
  });

  const removeEmployer = api.admin.removeEmployerSlotBlocks.useMutation({
    onSuccess: async () => {
      await invalidate();
      setSelectedSlotIds(new Set());
      setActionError(null);
    },
    onError: (e) => setActionError(e.message),
  });

  const activeBlocks = useMemo(
    () => (blocksQuery.data?.blocks ?? []) as ActiveBlock[],
    [blocksQuery.data?.blocks],
  );
  const templateTimes: TemplateTime[] = blocksQuery.data?.templateTimes ?? [];
  const employerCount = blocksQuery.data?.companyCount ?? 0;

  const blockedMs = useMemo(
    () => new Set(activeBlocks.map((b) => b.startsAtMs)),
    [activeBlocks],
  );

  const companies = useMemo(() => {
    if (!board.data) return [];
    return board.data.map((c) => ({
      ...c,
      slots: c.slots.map((s) => ({
        ...s,
        startsAt: new Date(s.startsAt),
      })),
    }));
  }, [board.data]);

  const filteredCompanies = useMemo(() => {
    const q = companyQuery.trim().toLowerCase();
    if (!q) return companies;
    return companies.filter((c) => c.name.toLowerCase().includes(q));
  }, [companies, companyQuery]);

  const selectedBlockList = [...selectedBlockTimes];
  const pickerList = [...pickerTimes];
  const selectedSlotList = [...selectedSlotIds];

  const employerSlots = useMemo(() => {
    const all: BoardSlot[] = [];
    for (const c of companies) all.push(...c.slots);
    return all;
  }, [companies]);

  const employerSelectionHasBlocked = employerSlots.some(
    (s) => selectedSlotIds.has(s.id) && s.isBlocked,
  );
  const employerSelectionHasOpen = employerSlots.some(
    (s) => selectedSlotIds.has(s.id) && !s.isBlocked && !s.isBooked,
  );

  const pickerHasNewTimes = pickerList.some((ms) => !blockedMs.has(ms));

  function resetModes() {
    setAddBlockMode(false);
    setSelectedBlockTimes(new Set());
    setPickerTimes(new Set());
    setSelectedSlotIds(new Set());
    setActionError(null);
  }

  function toggleEmployerMode() {
    setEmployerMode((v) => !v);
    resetModes();
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <H3>Block times</H3>
          <p className="mt-1 max-w-2xl text-sm text-steel">
            {employerMode
              ? "Database view per employer: gray = admin block, faded = student booked, red = open."
              : "Event-wide blocks apply to every employer. This list shows only admin blocks — not student bookings."}
          </p>
        </div>
        <Button
          type="button"
          size="sm"
          variant={employerMode ? "solid" : "ghost"}
          onClick={toggleEmployerMode}
        >
          {employerMode ? "Back to event-wide blocks" : "Per-employer times…"}
        </Button>
      </div>

      {!employerMode && blocksQuery.isPending && (
        <p className="text-sm text-steel">Loading…</p>
      )}
      {!employerMode && blocksQuery.isError && (
        <p className="text-sm text-csa-red" role="alert">
          Could not load blocks: {blocksQuery.error.message}
        </p>
      )}
      {!employerMode &&
        !blocksQuery.isPending &&
        !blocksQuery.isError &&
        employerCount === 0 && (
        <p className="text-sm text-steel">No companies on the event yet.</p>
      )}

      {!employerMode && employerCount > 0 && (
        <>
          <div className="rounded-2xl border border-line bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-steel-dark">
                Event-wide admin blocks
              </p>
              {!addBlockMode && (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setAddBlockMode(true);
                    setSelectedBlockTimes(new Set());
                    setActionError(null);
                  }}
                >
                  Add time blocks…
                </Button>
              )}
            </div>

            {activeBlocks.length === 0 && !addBlockMode && (
              <p className="mt-2 text-sm text-steel">
                No event-wide blocks yet. Use &quot;Add time blocks…&quot; to
                block times for all employers.
              </p>
            )}

            {activeBlocks.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {activeBlocks.map((row) => (
                  <BlockPill
                    key={row.startsAtMs}
                    label={
                      row.blockedCompanyCount < row.companyCount
                        ? `${row.label} (${row.blockedCompanyCount}/${row.companyCount})`
                        : row.label
                    }
                    reason={row.adminBlockReason}
                    coverage={
                      row.blockedCompanyCount < row.companyCount
                        ? "Not on every employer yet"
                        : "All employers"
                    }
                    selected={selectedBlockTimes.has(row.startsAtMs)}
                    onToggle={() => {
                      if (addBlockMode) return;
                      setSelectedBlockTimes((prev) => {
                        const next = new Set(prev);
                        if (next.has(row.startsAtMs)) next.delete(row.startsAtMs);
                        else next.add(row.startsAtMs);
                        return next;
                      });
                      if (
                        !reason.trim() &&
                        row.adminBlockReason &&
                        !selectedBlockTimes.has(row.startsAtMs)
                      ) {
                        setReason(row.adminBlockReason);
                      }
                      setActionError(null);
                    }}
                  />
                ))}
              </div>
            )}

            {!addBlockMode && activeBlocks.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  disabled={
                    applyGlobal.isPending ||
                    selectedBlockList.length === 0 ||
                    !selectedBlockList.some((ms) => {
                      const row = activeBlocks.find((b) => b.startsAtMs === ms);
                      return (
                        row &&
                        row.blockedCompanyCount < row.companyCount &&
                        row.adminBlockReason
                      );
                    })
                  }
                  onClick={() => {
                    const toSync = selectedBlockList.filter((ms) => {
                      const row = activeBlocks.find((b) => b.startsAtMs === ms);
                      return (
                        row &&
                        row.blockedCompanyCount < row.companyCount &&
                        row.adminBlockReason
                      );
                    });
                    if (toSync.length === 0) return;
                    const reasonForSync =
                      activeBlocks.find((b) => b.startsAtMs === toSync[0])
                        ?.adminBlockReason ?? "";
                    applyGlobal.mutate({
                      startsAtMs: toSync,
                      reason: reasonForSync,
                    });
                  }}
                >
                  Apply to all employers
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  disabled={
                    removeGlobal.isPending || selectedBlockList.length === 0
                  }
                  onClick={() =>
                    removeGlobal.mutate({ startsAtMs: selectedBlockList })
                  }
                >
                  Unblock selected
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => setSelectedBlockTimes(new Set())}
                >
                  Clear selection
                </Button>
              </div>
            )}
            {!addBlockMode && selectedBlockList.length > 0 && (
              <div className="mt-4 border-t border-line pt-4">
                <label className="flex max-w-lg flex-col gap-1 text-sm">
                  Reason for selected times (admins only)
                  <textarea
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    rows={2}
                    placeholder="e.g. Lunch break…"
                    className="rounded border border-steel px-3 py-2"
                  />
                </label>
                <Button
                  type="button"
                  size="sm"
                  className="mt-2"
                  disabled={
                    applyGlobal.isPending ||
                    !reason.trim() ||
                    selectedBlockList.length === 0
                  }
                  onClick={() =>
                    applyGlobal.mutate({
                      startsAtMs: selectedBlockList,
                      reason: reason.trim(),
                    })
                  }
                >
                  Save reason / re-apply block
                </Button>
              </div>
            )}
          </div>

          {addBlockMode && (
            <div className="rounded-2xl border border-line bg-white p-4">
              <p className="text-sm font-semibold text-steel-dark">
                Pick times to block (all employers)
              </p>
              <p className="mt-1 text-sm text-steel">
                Template grid only — student bookings are not shown here.
              </p>
              <div className="mt-3 flex max-h-64 flex-wrap gap-2 overflow-y-auto">
                {templateTimes.map((row) => (
                  <PickTimePill
                    key={row.startsAtMs}
                    label={row.label}
                    disabled={blockedMs.has(row.startsAtMs)}
                    selected={pickerTimes.has(row.startsAtMs)}
                    onToggle={() => {
                      if (blockedMs.has(row.startsAtMs)) return;
                      setPickerTimes((prev) => {
                        const next = new Set(prev);
                        if (next.has(row.startsAtMs)) next.delete(row.startsAtMs);
                        else next.add(row.startsAtMs);
                        return next;
                      });
                      setActionError(null);
                    }}
                  />
                ))}
              </div>
              <label className="mt-4 flex max-w-lg flex-col gap-1 text-sm">
                Reason (admins only)
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows={2}
                  placeholder="e.g. Lunch break, fire drill…"
                  className="rounded border border-steel px-3 py-2"
                />
              </label>
              {actionError && (
                <p className="mt-2 text-sm text-csa-red" role="alert">
                  {actionError}
                </p>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  disabled={
                    applyGlobal.isPending ||
                    pickerList.length === 0 ||
                    !reason.trim() ||
                    !pickerHasNewTimes
                  }
                  onClick={() =>
                    applyGlobal.mutate({
                      startsAtMs: pickerList,
                      reason: reason.trim(),
                    })
                  }
                >
                  Block selected times
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setAddBlockMode(false);
                    setPickerTimes(new Set());
                    setReason("");
                    setActionError(null);
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </>
      )}

      {employerMode && board.isPending && (
        <p className="text-sm text-steel">Loading employer schedules…</p>
      )}
      {employerMode && board.isError && (
        <p className="text-sm text-csa-red" role="alert">
          Could not load schedules: {board.error.message}
        </p>
      )}

      {employerMode &&
        !board.isPending &&
        !board.isError &&
        companies.length === 0 && (
          <p className="text-sm text-steel">No companies on the event yet.</p>
        )}

      {employerMode && !board.isPending && !board.isError && companies.length > 0 && (
        <>
          <input
            type="search"
            value={companyQuery}
            onChange={(e) => setCompanyQuery(e.target.value)}
            placeholder="Search employers…"
            className="max-w-md rounded border border-steel px-3 py-2 text-sm"
            autoComplete="off"
          />
          <div className="grid max-h-[28rem] grid-cols-1 gap-3 overflow-y-auto sm:grid-cols-2">
            {filteredCompanies.map((company) => {
              const expanded = expandedCompanyIds.has(company.id);
              return (
                <div
                  key={company.id}
                  className="overflow-hidden rounded-2xl border border-line bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() =>
                      setExpandedCompanyIds((prev) => {
                        const next = new Set(prev);
                        if (next.has(company.id)) next.delete(company.id);
                        else next.add(company.id);
                        return next;
                      })
                    }
                    className="flex w-full items-center justify-between gap-2 p-4 text-left hover:bg-mist/30"
                  >
                    <span className="font-head font-bold text-csa-red">
                      {company.name}
                    </span>
                    <span className="text-steel" aria-hidden>
                      {expanded ? "▾" : "▸"}
                    </span>
                  </button>
                  {expanded && (
                    <div className="flex flex-wrap gap-2 border-t border-line px-4 pb-4 pt-3">
                      {company.slots.map((slot) => (
                        <EmployerSlotPill
                          key={slot.id}
                          slot={slot}
                          selected={selectedSlotIds.has(slot.id)}
                          onToggle={() => {
                            setSelectedSlotIds((prev) => {
                              const next = new Set(prev);
                              if (next.has(slot.id)) next.delete(slot.id);
                              else next.add(slot.id);
                              return next;
                            });
                            setActionError(null);
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {filteredCompanies.length === 0 && (
            <p className="text-sm text-steel">No employers match your search.</p>
          )}
          <div className="rounded-xl border border-line bg-mist/30 p-4">
            <label className="flex max-w-lg flex-col gap-1 text-sm">
              Reason (admins only)
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={2}
                className="rounded border border-steel px-3 py-2"
              />
            </label>
            {actionError && (
              <p className="mt-2 text-sm text-csa-red">{actionError}</p>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                disabled={
                  applyEmployer.isPending ||
                  selectedSlotList.length === 0 ||
                  !reason.trim() ||
                  !employerSelectionHasOpen
                }
                onClick={() =>
                  applyEmployer.mutate({
                    slotIds: selectedSlotList,
                    reason: reason.trim(),
                  })
                }
              >
                Block selection
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                disabled={
                  removeEmployer.isPending ||
                  selectedSlotList.length === 0 ||
                  !employerSelectionHasBlocked
                }
                onClick={() =>
                  removeEmployer.mutate({ slotIds: selectedSlotList })
                }
              >
                Unblock selection
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}