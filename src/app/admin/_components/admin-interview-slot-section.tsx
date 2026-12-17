"use client";

import { useEffect, useState } from "react";

import AdminSlotTools from "@/app/admin/_components/admin-slot-tools";
import Button from "@/app/_components/button";
import ConfirmDialog from "@/app/_components/confirm-dialog";
import { H3 } from "@/app/_components/ui";
import { api } from "@/trpc/react";

export type SlotTemplateFormSlice = {
  slotStart: string;
  slotEnd: string;
  interval: number;
};

type Props = {
  form: SlotTemplateFormSlice;
  onFormChange: (next: SlotTemplateFormSlice) => void;
  onSaveTemplate: () => void;
  saveTemplatePending: boolean;
};

export default function AdminInterviewSlotSection({
  form,
  onFormChange,
  onSaveTemplate,
  saveTemplatePending,
}: Props) {
  const utils = api.useUtils();
  const settings = api.admin.getEventSettings.useQuery();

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
  const [confirmFullRegen, setConfirmFullRegen] = useState(false);

  useEffect(() => {
    if (!settings.data || slotBaseline) return;
    setSlotBaseline({
      slotWindowStartMinutes: settings.data.slotWindowStartMinutes,
      slotWindowEndMinutes: settings.data.slotWindowEndMinutes,
      slotIntervalMinutes: settings.data.slotIntervalMinutes,
    });
  }, [settings.data, slotBaseline]);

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

  function saveSlotTemplateOnly() {
    onSaveTemplate();
    void refreshRegenPlan();
  }

  return (
    <div className="flex max-w-lg flex-col gap-4">
      <p className="text-sm text-steel">
        <strong>General template</strong> applies to every company. After you
        save grid changes, use <strong>smart sync</strong> below: extending the
        day only adds empty slots and keeps bookings; a shorter window or new
        interval needs a full regen (clears all bookings — email students to
        re-pick times).
      </p>
      <label className="flex flex-col gap-1 text-sm">
        Daily window start (ET)
        <input
          type="time"
          value={form.slotStart}
          onChange={(e) =>
            onFormChange({ ...form, slotStart: e.target.value })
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
            onFormChange({ ...form, slotEnd: e.target.value })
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
            onFormChange({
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
        loading={saveTemplatePending}
        onClick={saveSlotTemplateOnly}
      >
        Save slot template settings
      </Button>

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
              loading={applySlotSmart.isPending}
              onClick={() => applySlotSmart.mutate({ mode: "extend" })}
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
              loading={applySlotSmart.isPending}
              onClick={() => setConfirmFullRegen(true)}
            >
              Full regen (clear bookings)
            </Button>
          )}
        </div>
      )}

      <ConfirmDialog
        open={confirmFullRegen}
        title="Full slot regen"
        danger
        confirmLabel="Clear bookings"
        loading={applySlotSmart.isPending}
        message="Full regen deletes all slots and clears every student booking. Continue?"
        onCancel={() => {
          if (applySlotSmart.isPending) return;
          setConfirmFullRegen(false);
        }}
        onConfirm={() => {
          applySlotSmart.mutate(
            { mode: "full_regen" },
            { onSettled: () => setConfirmFullRegen(false) },
          );
        }}
      />

      <AdminSlotTools />
    </div>
  );
}