"use client";

import { useMemo, useState } from "react";

import AdminAccordionSection from "@/app/admin/_components/admin-accordion-section";
import AdminExportsCard from "@/app/admin/_components/admin-exports-card";
import AdminInterviewSlotSection from "@/app/admin/_components/admin-interview-slot-section";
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
  const setRegistrationOpen = api.admin.setStudentRegistrationOpen.useMutation({
    onSuccess: async () => {
      await utils.admin.getEventSettings.invalidate();
      await utils.cc.publicLanding.invalidate();
    },
  });
  const [eventForm, setEventForm] = useState<EventFormState | null>(null);
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const form = useMemo(() => {
    if (!settings.data) return null;
    if (eventForm) return eventForm;
    return buildFormFromSettings(settings.data);
  }, [settings.data, eventForm]);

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
    updateSettings.mutate({
      slotWindowStartMinutes: timeInputToMinutes(form.slotStart),
      slotWindowEndMinutes: timeInputToMinutes(form.slotEnd),
      slotIntervalMinutes: form.interval,
    });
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
              <p className="text-sm text-steel">
                These dates apply to the whole event.
              </p>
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
          {form && (
            <div className="mt-4">
              <AdminInterviewSlotSection
                form={form}
                onFormChange={(next) => setEventForm({ ...form, ...next })}
                onSaveTemplate={saveSlotTemplateOnly}
                saveTemplatePending={updateSettings.isPending}
              />
            </div>
          )}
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