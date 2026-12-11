"use client";

import { useEffect, useMemo, useState } from "react";

import AdminAccordionSection from "@/app/admin/_components/admin-accordion-section";
import AdminExportsCard from "@/app/admin/_components/admin-exports-card";
import AdminSlotTools from "@/app/admin/_components/admin-slot-tools";
import AdminStudentLookup from "@/app/admin/_components/admin-student-lookup";
import AdminStudentMetrics from "@/app/admin/_components/admin-student-metrics";
import EasternDateTimeFields, {
  easternPartsFromUtc,
  utcFromEasternParts,
} from "@/app/admin/_components/eastern-datetime-fields";
import AdminGuard from "@/app/admin/_components/admin-guard";
import MasterPlanBoard from "@/app/admin/_components/master-plan-board";
import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, H3, Section } from "@/app/_components/ui";
import { api } from "@/trpc/react";

function minutesToTimeInput(m: number) {
  const h = Math.floor(m / 60);
  const min = m % 60;
  return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
}

function timeInputToMinutes(value: string) {
  const [h, m] = value.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

type EventFormState = {
  regOpenDate: string;
  regOpenTime: string;
  regCloseDate: string;
  regCloseTime: string;
  eventStartDate: string;
  eventStartTime: string;
  eventEndDate: string;
  eventEndTime: string;
  slotStart: string;
  slotEnd: string;
  interval: number;
};

function buildFormFromSettings(d: {
  studentRegistrationOpensAt: Date | null;
  studentRegistrationClosesAt: Date | null;
  startsAt: Date | null;
  endsAt: Date | null;
  slotWindowStartMinutes: number;
  slotWindowEndMinutes: number;
  slotIntervalMinutes: number;
}): EventFormState {
  const open = easternPartsFromUtc(d.studentRegistrationOpensAt);
  const close = easternPartsFromUtc(d.studentRegistrationClosesAt);
  const evStart = easternPartsFromUtc(d.startsAt);
  const evEnd = easternPartsFromUtc(d.endsAt);
  return {
    regOpenDate: open.date,
    regOpenTime: open.time,
    regCloseDate: close.date,
    regCloseTime: close.time,
    eventStartDate: evStart.date,
    eventStartTime: evStart.time,
    eventEndDate: evEnd.date,
    eventEndTime: evEnd.time,
    slotStart: minutesToTimeInput(d.slotWindowStartMinutes),
    slotEnd: minutesToTimeInput(d.slotWindowEndMinutes),
    interval: d.slotIntervalMinutes,
  };
}

function AdminCcStudentsContent() {
  const utils = api.useUtils();
  const settings = api.admin.getEventSettings.useQuery();
  const planBoard = api.admin.masterPlanBoard.useQuery();

  const updateSettings = api.admin.updateEventSettings.useMutation({
    onSuccess: async () => {
      await utils.admin.getEventSettings.invalidate();
      await utils.cc.publicLanding.invalidate();
    },
  });
  const applySlotSmart = api.admin.applySlotTemplateSmart.useMutation({
    onSuccess: async () => {
      await utils.admin.masterPlanBoard.invalidate();
      await utils.admin.studentDashboardMetrics.invalidate();
      const fresh = await utils.admin.getEventSettings.fetch();
      setRegenPlan(null);
      setSlotBaseline({
        slotWindowStartMinutes: fresh.slotWindowStartMinutes,
        slotWindowEndMinutes: fresh.slotWindowEndMinutes,
        slotIntervalMinutes: fresh.slotIntervalMinutes,
      });
    },
  });
  const setRegistrationOpen = api.admin.setStudentRegistrationOpen.useMutation({
    onSuccess: async () => {
      await utils.admin.getEventSettings.invalidate();
      await utils.cc.publicLanding.invalidate();
    },
  });
  const [eventForm, setEventForm] = useState<EventFormState | null>(null);
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const [slotBaseline, setSlotBaseline] = useState<{
    slotWindowStartMinutes: number;
    slotWindowEndMinutes: number;
    slotIntervalMinutes: number;
  } | null>(null);
  const [regenPlan, setRegenPlan] = useState<{
    strategy: "none" | "extend" | "full_regen";
    reason: string;
    newSlotCount: number;
    bookingCount: number;
  } | null>(null);

  useEffect(() => {
    if (!settings.data || slotBaseline) return;
    setSlotBaseline({
      slotWindowStartMinutes: settings.data.slotWindowStartMinutes,
      slotWindowEndMinutes: settings.data.slotWindowEndMinutes,
      slotIntervalMinutes: settings.data.slotIntervalMinutes,
    });
  }, [settings.data, slotBaseline]);

  const form = useMemo(() => {
    if (!settings.data) return null;
    if (eventForm) return eventForm;
    return buildFormFromSettings(settings.data);
  }, [settings.data, eventForm]);

  async function refreshRegenPlan() {
    if (!slotBaseline) return;
    const plan = await utils.admin.previewSlotRegen.fetch({
      previousStartMinutes: slotBaseline.slotWindowStartMinutes,
      previousEndMinutes: slotBaseline.slotWindowEndMinutes,
      previousInterval: slotBaseline.slotIntervalMinutes,
    });
    setRegenPlan(plan);
    if (plan.strategy === "none") {
      const fresh = await utils.admin.getEventSettings.fetch();
      setSlotBaseline({
        slotWindowStartMinutes: fresh.slotWindowStartMinutes,
        slotWindowEndMinutes: fresh.slotWindowEndMinutes,
        slotIntervalMinutes: fresh.slotIntervalMinutes,
      });
    }
  }

  function saveEventSettings() {
    if (!form) return;
    updateSettings.mutate({
      studentRegistrationOpensAt:
        form.regOpenDate && form.regOpenTime
          ? utcFromEasternParts(form.regOpenDate, form.regOpenTime)
          : null,
      studentRegistrationClosesAt:
        form.regCloseDate && form.regCloseTime
          ? utcFromEasternParts(form.regCloseDate, form.regCloseTime)
          : null,
      startsAt:
        form.eventStartDate && form.eventStartTime
          ? utcFromEasternParts(form.eventStartDate, form.eventStartTime)
          : null,
      endsAt:
        form.eventEndDate && form.eventEndTime
          ? utcFromEasternParts(form.eventEndDate, form.eventEndTime)
          : null,
      slotWindowStartMinutes: timeInputToMinutes(form.slotStart),
      slotWindowEndMinutes: timeInputToMinutes(form.slotEnd),
      slotIntervalMinutes: form.interval,
    });
  }

  function saveSlotTemplateOnly() {
    if (!form) return;
    updateSettings.mutate(
      {
        slotWindowStartMinutes: timeInputToMinutes(form.slotStart),
        slotWindowEndMinutes: timeInputToMinutes(form.slotEnd),
        slotIntervalMinutes: form.interval,
      },
      {
        onSuccess: async () => {
          await utils.admin.getEventSettings.invalidate();
          await refreshRegenPlan();
        },
      },
    );
  }

  return (
    <>
      <PageHero title="Construction Connections — Students" />
      <Section className="flex max-w-6xl flex-col gap-5">
        <Button href="/admin?tab=construction-connections" variant="ghost" size="sm">
          ← Admin dashboard
        </Button>

        <AdminStudentMetrics />
        <AdminStudentLookup />

        <AdminAccordionSection
          id="master-plan"
          title="Master schedule plan"
          openId={openPanel}
          onOpenIdChange={setOpenPanel}
        >
          <MasterPlanBoard
            companies={planBoard.data}
            loading={planBoard.isPending}
          />
          <AdminExportsCard embedded />
        </AdminAccordionSection>

        <AdminAccordionSection
          id="event-windows"
          title="Event & student registration"
          openId={openPanel}
          onOpenIdChange={setOpenPanel}
        >
          {settings.data && form && (
            <div className="mt-4 flex max-w-lg flex-col gap-3">
              <p className="text-sm text-steel">
                Live status:{" "}
                <strong>
                  {settings.data.registrationOpen ? "Open" : "Closed"}
                </strong>
                {settings.data.registrationManual !== "schedule" && (
                  <>
                    {" "}
                    (manual{" "}
                    {settings.data.registrationManual === "open"
                      ? "open"
                      : "closed"}
                    )
                  </>
                )}
              </p>
              <p className="text-sm text-steel">
                Scheduled window: {settings.data.registrationWindowLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  disabled={setRegistrationOpen.isPending}
                  onClick={() =>
                    setRegistrationOpen.mutate({ state: "open" })
                  }
                >
                  Open registration now
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  disabled={setRegistrationOpen.isPending}
                  onClick={() =>
                    setRegistrationOpen.mutate({ state: "closed" })
                  }
                >
                  Close registration now
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  disabled={setRegistrationOpen.isPending}
                  onClick={() =>
                    setRegistrationOpen.mutate({ state: "schedule" })
                  }
                >
                  Use scheduled window
                </Button>
              </div>
              <EasternDateTimeFields
                label="Registration opens"
                utcValue={settings.data.studentRegistrationOpensAt}
                date={form.regOpenDate}
                time={form.regOpenTime}
                onChange={({ date, time }) =>
                  setEventForm({ ...form, regOpenDate: date, regOpenTime: time })
                }
              />
              <EasternDateTimeFields
                label="Registration closes"
                utcValue={settings.data.studentRegistrationClosesAt}
                date={form.regCloseDate}
                time={form.regCloseTime}
                onChange={({ date, time }) =>
                  setEventForm({
                    ...form,
                    regCloseDate: date,
                    regCloseTime: time,
                  })
                }
              />
              <hr className="my-4 border-line" />
              <H3>Event day</H3>
              <EasternDateTimeFields
                label="Event day starts"
                utcValue={settings.data.startsAt}
                date={form.eventStartDate}
                time={form.eventStartTime}
                onChange={({ date, time }) =>
                  setEventForm({
                    ...form,
                    eventStartDate: date,
                    eventStartTime: time,
                  })
                }
              />
              <EasternDateTimeFields
                label="Event day ends"
                utcValue={settings.data.endsAt}
                date={form.eventEndDate}
                time={form.eventEndTime}
                onChange={({ date, time }) =>
                  setEventForm({
                    ...form,
                    eventEndDate: date,
                    eventEndTime: time,
                  })
                }
              />
              <Button
                type="button"
                size="sm"
                disabled={updateSettings.isPending}
                onClick={saveEventSettings}
              >
                Save event settings
              </Button>
            </div>
          )}
        </AdminAccordionSection>

        <AdminAccordionSection
          id="interview-slots"
          title="Interview time slots"
          openId={openPanel}
          onOpenIdChange={setOpenPanel}
        >
          <div className="flex max-w-lg flex-col gap-4">
            <p className="text-sm text-steel">
              <strong>General template</strong> applies to every company. After
              you save grid changes, use <strong>smart sync</strong> below:
              extending the day only adds empty slots and keeps bookings; a
              shorter window or new interval needs a full regen (clears all
              bookings — email students to re-pick times).
            </p>
            {form && (
              <>
                <label className="flex flex-col gap-1 text-sm">
                  Daily window start (ET)
                  <input
                    type="time"
                    value={form.slotStart}
                    onChange={(e) =>
                      setEventForm({ ...form, slotStart: e.target.value })
                    }
                    className="admin-scroll-time max-h-32 min-h-11 rounded border border-steel px-3 py-2"
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm">
                  Daily window end (ET)
                  <input
                    type="time"
                    value={form.slotEnd}
                    onChange={(e) =>
                      setEventForm({ ...form, slotEnd: e.target.value })
                    }
                    className="admin-scroll-time max-h-32 min-h-11 rounded border border-steel px-3 py-2"
                  />
                </label>
                <label className="flex flex-col gap-1 text-sm">
                  Slot interval (minutes)
                  <input
                    type="number"
                    min={5}
                    max={60}
                    value={form.interval}
                    onChange={(e) =>
                      setEventForm({
                        ...form,
                        interval: Number(e.target.value),
                      })
                    }
                    className="rounded border border-steel px-3 py-2"
                  />
                </label>
                <Button
                  type="button"
                  size="sm"
                  disabled={updateSettings.isPending}
                  onClick={saveSlotTemplateOnly}
                >
                  Save slot template settings
                </Button>
              </>
            )}

            {regenPlan && regenPlan.strategy !== "none" && (
              <div className="rounded-xl border border-line bg-mist/40 p-4">
                <H3>Smart slot sync</H3>
                <p className="mt-2 text-sm text-steel">{regenPlan.reason}</p>
                <p className="mt-1 text-sm text-steel">
                  {regenPlan.bookingCount} student bookings on the grid ·{" "}
                  {regenPlan.newSlotCount} slots per company after sync.
                </p>
                {regenPlan.strategy === "extend" && (
                  <Button
                    type="button"
                    size="sm"
                    className="mt-3"
                    disabled={applySlotSmart.isPending}
                    onClick={() =>
                      applySlotSmart.mutate({ mode: "extend" })
                    }
                  >
                    Add new slots (keep bookings)
                  </Button>
                )}
                {regenPlan.strategy === "full_regen" && (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="mt-3"
                    disabled={applySlotSmart.isPending}
                    onClick={() => {
                      if (
                        !window.confirm(
                          "Full regen deletes all slots and clears every student booking. Continue?",
                        )
                      ) {
                        return;
                      }
                      applySlotSmart.mutate({ mode: "full_regen" });
                    }}
                  >
                    Full regen (clear bookings)
                  </Button>
                )}
              </div>
            )}

            <AdminSlotTools />
          </div>
        </AdminAccordionSection>
      </Section>
    </>
  );
}

export default function AdminCcStudentsPage() {
  return (
    <AdminGuard>
      <AdminCcStudentsContent />
    </AdminGuard>
  );
}