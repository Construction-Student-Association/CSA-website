"use client";

import { useState } from "react";

import Button from "@/app/_components/button";
import ConfirmDialog from "@/app/_components/confirm-dialog";
import { Card, H2, H3 } from "@/app/_components/ui";
import { api } from "@/trpc/react";

type SponsorshipTier = "SILVER" | "GOLD" | "PLATINUM";

type EmployerRow = {
  userId: string;
  companyId: string;
  companyName: string;
  email: string | null;
  approvalStatus: "PENDING" | "APPROVED";
  representative1: string;
  phone?: string | null;
  contactEmail?: string | null;
  seekingLabel: string;
  tier?: string | null;
  tables?: number | null;
  paidAt?: Date | null;
  paymentStatus: "paid" | "registered";
  holdExpiresAt?: Date | null;
  holdTier?: string | null;
};

const TIER_OPTIONS: { value: "" | SponsorshipTier; label: string }[] = [
  { value: "", label: "No tier (registered)" },
  { value: "SILVER", label: "Silver" },
  { value: "GOLD", label: "Gold" },
  { value: "PLATINUM", label: "Platinum" },
];

function tierSelectValue(row: EmployerRow): "" | SponsorshipTier {
  if (row.paymentStatus === "paid" && row.tier) {
    return row.tier as SponsorshipTier;
  }
  return "";
}

function EmployerCard({
  row,
  onApprove,
  onDeny,
  approvePending,
  denyPending,
  editingUserId,
  onEdit,
  editEmail,
  setEditEmail,
  editPassword,
  setEditPassword,
  editConfirm,
  setEditConfirm,
  accountError,
  onSaveAccount,
  onCancelEdit,
  savePending,
  onTierChange,
  tierChangePending,
}: {
  row: EmployerRow;
  onApprove: () => void;
  onDeny: () => void;
  approvePending: boolean;
  denyPending: boolean;
  editingUserId: string | null;
  onEdit: () => void;
  editEmail: string;
  setEditEmail: (v: string) => void;
  editPassword: string;
  setEditPassword: (v: string) => void;
  editConfirm: string;
  setEditConfirm: (v: string) => void;
  accountError: string | null;
  onSaveAccount: () => void;
  onCancelEdit: () => void;
  savePending: boolean;
  onTierChange: (tier: "" | SponsorshipTier) => void;
  tierChangePending: boolean;
}) {
  const statusLabel =
    row.approvalStatus === "PENDING"
      ? row.paymentStatus === "paid"
        ? "Paid · pending exec review"
        : row.holdTier
          ? `Registered · hold (${row.holdTier})`
          : "Registered · not paid yet"
      : row.paymentStatus === "paid"
        ? "Approved · paid"
        : "Approved · registered only";

  return (
    <li className="rounded-xl border border-line bg-mist/20 p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-head text-lg font-bold text-steel-dark">
            {row.companyName}
          </p>
          <p className="text-sm text-steel">
            {row.representative1} · {row.email}
          </p>
          <p className="text-sm text-steel">{row.seekingLabel}</p>
          <p className="mt-1 text-sm">
            <strong>{statusLabel}</strong>
            {row.paymentStatus === "paid" && row.tier && (
              <>
                {" "}
                · {row.tier}
                {row.tables
                  ? ` (${row.tables} table${row.tables > 1 ? "s" : ""})`
                  : ""}
              </>
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex flex-col gap-0.5 text-xs text-steel">
            Sponsorship
            <select
              key={`${row.companyId}-${tierSelectValue(row)}`}
              className="min-w-[11rem] rounded border border-steel bg-white px-2 py-1.5 text-sm text-steel-dark disabled:opacity-60"
              value={tierSelectValue(row)}
              disabled={tierChangePending}
              onChange={(e) => {
                const v = e.target.value as "" | SponsorshipTier;
                onTierChange(v);
              }}
            >
              {TIER_OPTIONS.map((opt) => (
                <option key={opt.value || "none"} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
          {row.approvalStatus === "PENDING" && (
            <Button
              type="button"
              size="sm"
              loading={approvePending}
              onClick={onApprove}
            >
              Approve
            </Button>
          )}
          <Button
            type="button"
            size="sm"
            variant="ghost"
            loading={denyPending}
            onClick={onDeny}
          >
            {row.approvalStatus === "PENDING" ? "Deny" : "Delete"}
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={onEdit}>
            Edit login
          </Button>
        </div>
      </div>

      {editingUserId === row.userId && (
        <div className="mt-4 max-w-md border-t border-line pt-4">
          <H3>Edit account</H3>
          <label className="mt-3 flex flex-col gap-1 text-sm">
            Email
            <input
              type="email"
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
              className="rounded border border-steel px-3 py-2"
            />
          </label>
          <label className="mt-3 flex flex-col gap-1 text-sm">
            New password
            <input
              type="password"
              value={editPassword}
              onChange={(e) => setEditPassword(e.target.value)}
              className="rounded border border-steel px-3 py-2"
              autoComplete="new-password"
            />
          </label>
          <label className="mt-3 flex flex-col gap-1 text-sm">
            Confirm new password
            <input
              type="password"
              value={editConfirm}
              onChange={(e) => setEditConfirm(e.target.value)}
              className="rounded border border-steel px-3 py-2"
              autoComplete="new-password"
            />
          </label>
          {accountError && (
            <p className="mt-2 text-sm text-crimson">{accountError}</p>
          )}
          <div className="mt-3 flex gap-2">
            <Button
              type="button"
              size="sm"
              loading={savePending}
              onClick={onSaveAccount}
            >
              Save
            </Button>
            <Button type="button" size="sm" variant="ghost" onClick={onCancelEdit}>
              Cancel
            </Button>
          </div>
        </div>
      )}
    </li>
  );
}

type ListView = "pending" | "paid" | "registered";

type EmployerConfirmState =
  | {
      kind: "deny";
      row: EmployerRow;
    }
  | {
      kind: "tier";
      row: EmployerRow;
      nextTier: "" | SponsorshipTier;
    };

export default function AdminEmployerLookup() {
  const utils = api.useUtils();
  const list = api.admin.listRegisteredEmployers.useQuery();
  const [query, setQuery] = useState("");
  const search = api.admin.searchRegisteredEmployers.useQuery(
    { query },
    { enabled: query.trim().length >= 2 },
  );

  const approve = api.admin.approveEmployerCompany.useMutation({
    onSuccess: async () => {
      await utils.admin.listRegisteredEmployers.invalidate();
      await utils.admin.employerDashboardMetrics.invalidate();
      await utils.admin.searchRegisteredEmployers.invalidate();
    },
  });
  const deny = api.admin.denyEmployerCompany.useMutation({
    onSuccess: async () => {
      await utils.admin.listRegisteredEmployers.invalidate();
      await utils.admin.employerDashboardMetrics.invalidate();
      await utils.admin.searchRegisteredEmployers.invalidate();
    },
  });
  const updateAccount = api.admin.updateEmployerAccount.useMutation();
  const setTier = api.admin.setEmployerSponsorshipTier.useMutation({
    onSuccess: async () => {
      await utils.admin.listRegisteredEmployers.invalidate();
      await utils.admin.employerDashboardMetrics.invalidate();
      await utils.admin.searchRegisteredEmployers.invalidate();
      await utils.cc.publicSponsors.invalidate();
    },
  });

  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editEmail, setEditEmail] = useState("");
  const [editPassword, setEditPassword] = useState("");
  const [editConfirm, setEditConfirm] = useState("");
  const [accountError, setAccountError] = useState<string | null>(null);
  const [listView, setListView] = useState<ListView>("pending");
  const [tierError, setTierError] = useState<string | null>(null);
  const [tierChangingCompanyId, setTierChangingCompanyId] = useState<
    string | null
  >(null);
  const [confirmState, setConfirmState] = useState<EmployerConfirmState | null>(
    null,
  );

  const allRows: EmployerRow[] =
    query.trim().length >= 2 ? (search.data ?? []) : (list.data ?? []);

  const isSearching = query.trim().length >= 2;
  const pendingRows = allRows.filter((r) => r.approvalStatus === "PENDING");
  const paidRows = allRows.filter((r) => r.paymentStatus === "paid");
  const registeredRows = allRows.filter(
    (r) => r.paymentStatus === "registered",
  );

  const rows = isSearching
    ? allRows
    : listView === "paid"
      ? paidRows
      : listView === "registered"
        ? registeredRows
        : pendingRows;

  function startEdit(row: EmployerRow) {
    setEditingUserId(row.userId);
    setEditEmail(row.email ?? "");
    setEditPassword("");
    setEditConfirm("");
    setAccountError(null);
  }

  function saveAccount(userId: string) {
    setAccountError(null);
    updateAccount.mutate(
      {
        userId,
        email: editEmail || undefined,
        password: editPassword || undefined,
        confirmPassword: editConfirm || undefined,
      },
      {
        onSuccess: () => {
          setEditingUserId(null);
          void utils.admin.listRegisteredEmployers.invalidate();
          void utils.admin.searchRegisteredEmployers.invalidate();
        },
        onError: (e) => setAccountError(e.message),
      },
    );
  }

  function requestDeny(row: EmployerRow) {
    setConfirmState({ kind: "deny", row });
  }

  function requestTierChange(row: EmployerRow, value: "" | SponsorshipTier) {
    const current = tierSelectValue(row);
    if (value === current) return;
    setConfirmState({ kind: "tier", row, nextTier: value });
  }

  function runConfirmedAction() {
    if (!confirmState) return;
    if (confirmState.kind === "deny") {
      deny.mutate(
        { companyId: confirmState.row.companyId },
        { onSettled: () => setConfirmState(null) },
      );
      return;
    }

    const { row, nextTier } = confirmState;
    setTierError(null);
    setTierChangingCompanyId(row.companyId);
    setTier.mutate(
      { companyId: row.companyId, tier: nextTier === "" ? null : nextTier },
      {
        onSuccess: () => setConfirmState(null),
        onError: (e) => {
          setTierError(e.message);
          setConfirmState(null);
        },
        onSettled: () => setTierChangingCompanyId(null),
      },
    );
  }

  const confirmCopy = (() => {
    if (!confirmState) return null;
    if (confirmState.kind === "deny") {
      const row = confirmState.row;
      const action =
        row.approvalStatus === "PENDING" ? "Deny and remove" : "Delete";
      const paidNote =
        row.paymentStatus === "paid"
          ? "\n\nThis company has a recorded payment. You must process any refund yourself (e.g. in Square); this tool only removes their account and event data."
          : "";
      return {
        title: action === "Delete" ? "Delete employer" : "Deny employer",
        message: `${action} ${row.companyName}? This deletes their account and frees any held tables.${paidNote}`,
        danger: true,
        confirmLabel: action,
      };
    }
    const { row, nextTier } = confirmState;
    const label =
      nextTier === ""
        ? "remove sponsorship (registered only)"
        : `set tier to ${nextTier}`;
    return {
      title: "Change sponsorship tier",
      message: `${row.companyName}: ${label}?\n\nThis updates paid status, tables, and the public sponsors list when approved.`,
      danger: false,
      confirmLabel: "Save tier",
    };
  })();

  const listHeading =
    isSearching
      ? "Search results"
      : listView === "paid"
        ? "Paid employers"
        : listView === "registered"
          ? "Registered employers (no tier)"
          : "Employers awaiting review";

  return (
    <Card>
      <H2>{listHeading}</H2>
      <p className="mt-2 text-sm text-steel">
        Employers can sign up and pay on their own, or stay registered without a
        tier. Use the sponsorship dropdown to move companies between paid tiers
        or back to registered-only. After payment, review each company and
        approve or deny. Approve to keep them on the schedule and resume list;
        deny removes their account and event data. The system does{" "}
        <strong>not</strong> issue refunds — handle Square/refunds yourself
        when denying a paid company.
      </p>
      {!isSearching && (
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant={listView === "pending" ? "solid" : "ghost"}
            onClick={() => setListView("pending")}
          >
            Awaiting review ({pendingRows.length})
          </Button>
          <Button
            type="button"
            size="sm"
            variant={listView === "paid" ? "solid" : "ghost"}
            onClick={() => setListView("paid")}
          >
            View all paid employers ({paidRows.length})
          </Button>
          <Button
            type="button"
            size="sm"
            variant={listView === "registered" ? "solid" : "ghost"}
            onClick={() => setListView("registered")}
          >
            View all registered employers ({registeredRows.length})
          </Button>
        </div>
      )}
      <label className="mt-4 flex max-w-md flex-col gap-1 text-sm">
        Search employers
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Company, email, or representative"
          className="rounded border border-steel px-3 py-2"
        />
      </label>
      {tierError && (
        <p className="mt-3 text-sm text-crimson">{tierError}</p>
      )}
      <ul className="mt-4 flex flex-col gap-3">
        {rows.map((row) => (
          <EmployerCard
            key={row.companyId}
            row={row}
            onApprove={() => approve.mutate({ companyId: row.companyId })}
            onDeny={() => requestDeny(row)}
            approvePending={approve.isPending}
            denyPending={deny.isPending}
            editingUserId={editingUserId}
            onEdit={() => startEdit(row)}
            editEmail={editEmail}
            setEditEmail={setEditEmail}
            editPassword={editPassword}
            setEditPassword={setEditPassword}
            editConfirm={editConfirm}
            setEditConfirm={setEditConfirm}
            accountError={accountError}
            onSaveAccount={() => saveAccount(row.userId)}
            onCancelEdit={() => setEditingUserId(null)}
            savePending={updateAccount.isPending}
            onTierChange={(tier) => requestTierChange(row, tier)}
            tierChangePending={
              setTier.isPending && tierChangingCompanyId === row.companyId
            }
          />
        ))}
      </ul>
      {!list.isPending && rows.length === 0 && (
        <p className="mt-4 text-sm text-steel">
          {isSearching
            ? "No matches."
            : listView === "paid"
              ? "No paid employers yet."
              : listView === "registered"
                ? "No registered-only employers."
                : "No employers awaiting review."}
        </p>
      )}

      <ConfirmDialog
        open={confirmState !== null}
        title={confirmCopy?.title ?? "Confirm"}
        message={confirmCopy?.message ?? ""}
        confirmLabel={confirmCopy?.confirmLabel}
        danger={confirmCopy?.danger}
        loading={
          confirmState?.kind === "deny"
            ? deny.isPending
            : setTier.isPending
        }
        onCancel={() => {
          if (deny.isPending || setTier.isPending) return;
          setConfirmState(null);
        }}
        onConfirm={runConfirmedAction}
      />
    </Card>
  );
}