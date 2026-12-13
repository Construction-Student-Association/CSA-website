"use client";

import { useMemo, useState } from "react";

import AdminAccordionSection from "@/app/admin/_components/admin-accordion-section";
import AdminCcOverview from "@/app/admin/_components/admin-cc-overview";
import AdminEmployerLookup from "@/app/admin/_components/admin-employer-lookup";
import AdminExportsCard from "@/app/admin/_components/admin-exports-card";
import AdminGuard from "@/app/admin/_components/admin-guard";
import AdminInterviewSlotSection from "@/app/admin/_components/admin-interview-slot-section";
import AdminStudentLookup from "@/app/admin/_components/admin-student-lookup";
import EasternDateTimeFields, {
  easternPartsFromUtc,
  utcFromEasternParts,
} from "@/app/admin/_components/eastern-datetime-fields";
import MasterPlanBoard from "@/app/admin/_components/master-plan-board";
import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { H3, Section } from "@/app/_components/ui";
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

type FormState = {
  studentRegOpenDate: string;
  studentRegOpenTime: string;
  studentRegCloseDate: string;
  studentRegCloseTime: string;
  employerRegOpenDate: string;
  employerRegOpenTime: string;
  employerRegCloseDate: string;
  employerRegCloseTime: string;
  eventStartDate: string;
  eventStartTime: string;
  eventEndDate: string;
  eventEndTime: string;
  slotStart: string;
  slotEnd: string;
  interval: number;
  totalTables: number;
  silverPriceDollars: number;
  goldPriceDollars: number;
  platinumPriceDollars: number;
  silverTables: number;
  goldTables: number;
  platinumTables: number;
};

function buildForm(d: {
  studentRegistrationOpensAt: Date | null;
  studentRegistrationClosesAt: Date | null;
  employerRegistrationOpensAt: Date | null;
  employerRegistrationClosesAt: Date | null;
  startsAt: Date | null;
  endsAt: Date | null;
  slotWindowStartMinutes: number;
  slotWindowEndMinutes: number;
  slotIntervalMinutes: number;
  totalTables: number;
  silverPriceCents: number;
  goldPriceCents: number;
  platinumPriceCents: number;
  silverTables: number;
  goldTables: number;
  platinumTables: number;
}): FormState {
  const sOpen = easternPartsFromUtc(d.studentRegistrationOpensAt);
  const sClose = easternPartsFromUtc(d.studentRegistrationClosesAt);
  const eOpen = easternPartsFromUtc(d.employerRegistrationOpensAt);
  const eClose = easternPartsFromUtc(d.employerRegistrationClosesAt);
  const evStart = easternPartsFromUtc(d.startsAt);
  const evEnd = easternPartsFromUtc(d.endsAt);
  return {
    studentRegOpenDate: sOpen.date,
    studentRegOpenTime: sOpen.time,
    studentRegCloseDate: sClose.date,
    studentRegCloseTime: sClose.time,
    employerRegOpenDate: eOpen.date,
    employerRegOpenTime: eOpen.time,
    employerRegCloseDate: eClose.date,
    employerRegCloseTime: eClose.time,
    eventStartDate: evStart.date,
    eventStartTime: evStart.time,
    eventEndDate: evEnd.date,
    eventEndTime: evEnd.time,
    slotStart: minutesToTimeInput(d.slotWindowStartMinutes),
    slotEnd: minutesToTimeInput(d.slotWindowEndMinutes),
    interval: d.slotIntervalMinutes,
    totalTables: d.totalTables,
    silverPriceDollars: Math.round(d.silverPriceCents / 100),
    goldPriceDollars: Math.round(d.goldPriceCents / 100),
    platinumPriceDollars: Math.round(d.platinumPriceCents / 100),
    silverTables: d.silverTables,
    goldTables: d.goldTables,
    platinumTables: d.platinumTables,
  };
}

function AdminCcDashboardContent() {
  const utils = api.useUtils();
  const settings = api.admin.getEventSettings.useQuery();
  const planBoard = api.admin.masterPlanBoard.useQuery();
  const [eventForm, setEventForm] = useState<FormState | null>(null);
  const [openPanel, setOpenPanel] = useState<string | null>(null);

  const updateSettings = api.admin.updateEventSettings.useMutation({
    onSuccess: async () => {
      await utils.admin.getEventSettings.invalidate();
      await utils.admin.studentDashboardMetrics.invalidate();
      await utils.admin.employerDashboardMetrics.invalidate();
      await utils.cc.publicLanding.invalidate();
    },
  });
  const setStudentRegistrationOpen =
    api.admin.setStudentRegistrationOpen.useMutation({
      onSuccess: async () => {
        await utils.admin.getEventSettings.invalidate();
        await utils.cc.publicLanding.invalidate();
      },
    });
  const setEmployerRegistrationOpen =
    api.admin.setEmployerRegistrationOpen.useMutation({
      onSuccess: async () => {
        await utils.admin.getEventSettings.invalidate();
        await utils.cc.publicLanding.invalidate();
      },
    });

  const form = useMemo(() => {
    if (!settings.data) return null;
    if (eventForm) return eventForm;
    return buildForm(settings.data);
  }, [settings.data, eventForm]);

  function saveEventAndRegistration() {
    if (!form) return;
    updateSettings.mutate({
      studentRegistrationOpensAt:
        form.studentRegOpenDate && form.studentRegOpenTime
          ? utcFromEasternParts(
              form.studentRegOpenDate,
              form.studentRegOpenTime,
            )
          : null,
      studentRegistrationClosesAt:
        form.studentRegCloseDate && form.studentRegCloseTime
          ? utcFromEasternParts(
              form.studentRegCloseDate,
              form.studentRegCloseTime,
            )
          : null,
      employerRegistrationOpensAt:
        form.employerRegOpenDate && form.employerRegOpenTime
          ? utcFromEasternParts(
              form.employerRegOpenDate,
              form.employerRegOpenTime,
            )
          : null,
      employerRegistrationClosesAt:
        form.employerRegCloseDate && form.employerRegCloseTime
          ? utcFromEasternParts(
              form.employerRegCloseDate,
              form.employerRegCloseTime,
            )
          : null,
      startsAt:
        form.eventStartDate && form.eventStartTime
          ? utcFromEasternParts(form.eventStartDate, form.eventStartTime)
          : null,
      endsAt:
        form.eventEndDate && form.eventEndTime
          ? utcFromEasternParts(form.eventEndDate, form.eventEndTime)
          : null,
    });
  }

  function saveInventoryAndPricing() {
    if (!form) return;
    updateSettings.mutate({
      totalTables: form.totalTables,
      silverPriceCents: form.silverPriceDollars * 100,
      goldPriceCents: form.goldPriceDollars * 100,
      platinumPriceCents: form.platinumPriceDollars * 100,
      silverTables: form.silverTables,
      goldTables: form.goldTables,
      platinumTables: form.platinumTables,
    });
  }

  function saveSlotTemplate() {
    if (!form) return;
    updateSettings.mutate({
      slotWindowStartMinutes: timeInputToMinutes(form.slotStart),
      slotWindowEndMinutes: timeInputToMinutes(form.slotEnd),
      slotIntervalMinutes: form.interval,
    });
  }

  return (
    <>
      <PageHero title="Construction Connections" />
      <Section className="flex max-w-6xl flex-col gap-6">
        <Button href="/admin?tab=construction-connections" variant="ghost" size="sm">
          ← Admin dashboard
        </Button>

        <AdminCcOverview />

        <AdminAccordionSection
          id="schedule-exports"
          title="Schedule viewer & downloads"
          openId={openPanel}
          onOpenIdChange={setOpenPanel}
        >
          {planBoard.isError && (
            <p className="mb-4 text-sm text-csa-red" role="alert">
              Could not load schedule viewer: {planBoard.error.message}
            </p>
          )}
          <MasterPlanBoard
            companies={planBoard.data}
            loading={planBoard.isPending}
          />
          <AdminExportsCard embedded />
        </AdminAccordionSection>

        <AdminAccordionSection
          id="people"
          title="Students & employers"
          openId={openPanel}
          onOpenIdChange={setOpenPanel}
        >
          <div className="mt-4 flex flex-col gap-6">
            <div>
              <H3>Students</H3>
              <div className="mt-3">
                <AdminStudentLookup />
              </div>
            </div>
            <div>
              <H3>Employers</H3>
              <div className="mt-3">
                <AdminEmployerLookup />
              </div>
            </div>
          </div>
        </AdminAccordionSection>

        <AdminAccordionSection
          id="event-registration"
          title="Event day & registration"
          openId={openPanel}
          onOpenIdChange={setOpenPanel}
        >
          {settings.data && form && (
            <div className="mt-4 grid max-w-4xl gap-8 lg:grid-cols-2">
              <div className="flex flex-col gap-3">
                <H3>Students</H3>
                <p className="text-sm text-steel">
                  Signup:{" "}
                  <strong>
                    {settings.data.registrationOpen ? "Open" : "Closed"}
                  </strong>
                  {settings.data.registrationManual !== "schedule" && (
                    <>
                      {" "}
                      · manual{" "}
                      {settings.data.registrationManual === "open"
                        ? "open"
                        : "closed"}
                    </>
                  )}
                  {" · "}
                  Window: {settings.data.registrationWindowLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    disabled={setStudentRegistrationOpen.isPending}
                    onClick={() =>
                      setStudentRegistrationOpen.mutate({ state: "open" })
                    }
                  >
                    Open now
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    disabled={setStudentRegistrationOpen.isPending}
                    onClick={() =>
                      setStudentRegistrationOpen.mutate({ state: "closed" })
                    }
                  >
                    Close now
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    disabled={setStudentRegistrationOpen.isPending}
                    onClick={() =>
                      setStudentRegistrationOpen.mutate({ state: "schedule" })
                    }
                  >
                    Use schedule
                  </Button>
                </div>
                <EasternDateTimeFields
                  label="Registration opens"
                  utcValue={settings.data.studentRegistrationOpensAt}
                  date={form.studentRegOpenDate}
                  time={form.studentRegOpenTime}
                  onChange={({ date, time }) =>
                    setEventForm({
                      ...form,
                      studentRegOpenDate: date,
                      studentRegOpenTime: time,
                    })
                  }
                />
                <EasternDateTimeFields
                  label="Registration closes"
                  utcValue={settings.data.studentRegistrationClosesAt}
                  date={form.studentRegCloseDate}
                  time={form.studentRegCloseTime}
                  onChange={({ date, time }) =>
                    setEventForm({
                      ...form,
                      studentRegCloseDate: date,
                      studentRegCloseTime: time,
                    })
                  }
                />
              </div>

              <div className="flex flex-col gap-3">
                <H3>Employers</H3>
                <p className="text-sm text-steel">
                  Signup:{" "}
                  <strong>
                    {settings.data.employerRegistrationOpen ? "Open" : "Closed"}
                  </strong>
                  {!settings.data.employerRegistrationOpen &&
                    settings.data.tablesRemaining <= 0 && (
                      <> (no tables remaining)</>
                    )}
                  {settings.data.employerRegistrationManual !== "schedule" && (
                    <>
                      {" "}
                      · manual{" "}
                      {settings.data.employerRegistrationManual === "open"
                        ? "open"
                        : "closed"}
                    </>
                  )}
                  {" · "}
                  Window: {settings.data.employerRegistrationWindowLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    disabled={setEmployerRegistrationOpen.isPending}
                    onClick={() =>
                      setEmployerRegistrationOpen.mutate({ state: "open" })
                    }
                  >
                    Open now
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    disabled={setEmployerRegistrationOpen.isPending}
                    onClick={() =>
                      setEmployerRegistrationOpen.mutate({ state: "closed" })
                    }
                  >
                    Close now
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    disabled={setEmployerRegistrationOpen.isPending}
                    onClick={() =>
                      setEmployerRegistrationOpen.mutate({ state: "schedule" })
                    }
                  >
                    Use schedule
                  </Button>
                </div>
                <EasternDateTimeFields
                  label="Registration opens"
                  utcValue={settings.data.employerRegistrationOpensAt}
                  date={form.employerRegOpenDate}
                  time={form.employerRegOpenTime}
                  onChange={({ date, time }) =>
                    setEventForm({
                      ...form,
                      employerRegOpenDate: date,
                      employerRegOpenTime: time,
                    })
                  }
                />
                <EasternDateTimeFields
                  label="Registration closes"
                  utcValue={settings.data.employerRegistrationClosesAt}
                  date={form.employerRegCloseDate}
                  time={form.employerRegCloseTime}
                  onChange={({ date, time }) =>
                    setEventForm({
                      ...form,
                      employerRegCloseDate: date,
                      employerRegCloseTime: time,
                    })
                  }
                />
              </div>

              <div className="flex flex-col gap-3 lg:col-span-2">
                <hr className="border-line" />
                <H3>Event day</H3>
                <div className="grid gap-3 sm:grid-cols-2">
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
                </div>
                <Button
                  type="button"
                  size="sm"
                  disabled={updateSettings.isPending}
                  onClick={saveEventAndRegistration}
                >
                  Save event & registration settings
                </Button>
              </div>
            </div>
          )}
        </AdminAccordionSection>

        <AdminAccordionSection
          id="tables-pricing"
          title="Tables & sponsorship pricing"
          openId={openPanel}
          onOpenIdChange={setOpenPanel}
        >
          {settings.data && form && (
            <div className="mt-4 flex max-w-lg flex-col gap-3">
              <p className="text-sm text-steel">
                Inventory: {settings.data.tablesUsed} used ·{" "}
                {settings.data.tablesRemaining} remaining of{" "}
                {settings.data.totalTables}
              </p>
              <label className="flex flex-col gap-1 text-sm">
                Total tables at event
                <input
                  type="number"
                  min={0}
                  max={500}
                  value={form.totalTables}
                  onChange={(e) =>
                    setEventForm({
                      ...form,
                      totalTables: Number(e.target.value),
                    })
                  }
                  className="rounded border border-steel px-3 py-2"
                />
              </label>
              <hr className="my-2 border-line" />
              {(
                [
                  ["silver", "Silver"],
                  ["gold", "Gold"],
                  ["platinum", "Platinum"],
                ] as const
              ).map(([key, label]) => (
                <div key={key} className="flex flex-wrap gap-3">
                  <label className="flex flex-col gap-1 text-sm">
                    {label} price (USD)
                    <input
                      type="number"
                      min={0}
                      value={form[`${key}PriceDollars`]}
                      onChange={(e) =>
                        setEventForm({
                          ...form,
                          [`${key}PriceDollars`]: Number(e.target.value),
                        })
                      }
                      className="w-28 rounded border border-steel px-3 py-2"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-sm">
                    Tables per package
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={form[`${key}Tables`]}
                      onChange={(e) =>
                        setEventForm({
                          ...form,
                          [`${key}Tables`]: Number(e.target.value),
                        })
                      }
                      className="w-28 rounded border border-steel px-3 py-2"
                    />
                  </label>
                </div>
              ))}
              <Button
                type="button"
                size="sm"
                disabled={updateSettings.isPending}
                onClick={saveInventoryAndPricing}
              >
                Save tables & pricing
              </Button>
            </div>
          )}
        </AdminAccordionSection>

        <AdminAccordionSection
          id="interview-slots"
          title="Interview time slots & blocks"
          openId={openPanel}
          onOpenIdChange={setOpenPanel}
        >
          {form && (
            <div className="mt-4">
              <AdminInterviewSlotSection
                form={form}
                onFormChange={(next) => setEventForm({ ...form, ...next })}
                onSaveTemplate={saveSlotTemplate}
                saveTemplatePending={updateSettings.isPending}
              />
            </div>
          )}
        </AdminAccordionSection>
      </Section>
    </>
  );
}

export default function AdminCcPage() {
  return (
    <AdminGuard>
      <AdminCcDashboardContent />
    </AdminGuard>
  );
}
