"use client";

import { useState } from "react";

import Button from "@/app/_components/button";
import { Card, H2, H3 } from "@/app/_components/ui";
import { api } from "@/trpc/react";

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
  holdExpiresAt?: Date | null;
};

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
}) {
  const statusLabel =
    row.approvalStatus === "PENDING"
      ? row.paidAt
        ? "Paid · pending exec review"
        : "Registered · not paid yet"
      : row.paidAt
        ? "Approved · paid"
        : "Approved";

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
            {row.tier && (
              <>
                {" "}
                · {row.tier}
                {row.tables ? ` (${row.tables} table${row.tables > 1 ? "s" : ""})` : ""}
              </>
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {row.approvalStatus === "PENDING" && (
            <Button
              type="button"
              size="sm"
              disabled={approvePending}
              onClick={onApprove}
            >
              Approve
            </Button>
          )}
          <Button
            type="button"
            size="sm"
            variant="ghost"
            disabled={denyPending}
            onClick={onDeny}
          >
            {row.approvalStatus === "PENDING" ? "Deny" : "Remove"}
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
              disabled={savePending}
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

  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editEmail, setEditEmail] = useState("");
  const [editPassword, setEditPassword] = useState("");
  const [editConfirm, setEditConfirm] = useState("");
  const [accountError, setAccountError] = useState<string | null>(null);
  const [showApproved, setShowApproved] = useState(false);

  const allRows: EmployerRow[] =
    query.trim().length >= 2
      ? (search.data ?? [])
      : (list.data ?? []);

  const isSearching = query.trim().length >= 2;
  const pendingRows = allRows.filter((r) => r.approvalStatus === "PENDING");
  const approvedRows = allRows.filter((r) => r.approvalStatus === "APPROVED");
  const rows = isSearching
    ? allRows
    : showApproved
      ? allRows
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
        onSuccess: async () => {
          setEditingUserId(null);
          await utils.admin.listRegisteredEmployers.invalidate();
          await utils.admin.searchRegisteredEmployers.invalidate();
        },
        onError: (e) => setAccountError(e.message),
      },
    );
  }

  function confirmDeny(row: EmployerRow) {
    const action =
      row.approvalStatus === "PENDING" ? "Deny and remove" : "Remove";
    const paidNote = row.paidAt
      ? "\n\nThis company has a recorded payment. You must process any refund yourself (e.g. in Square); this tool only removes their account and event data."
      : "";
    if (
      !window.confirm(
        `${action} ${row.companyName}? This deletes their account and frees any held tables.${paidNote}`,
      )
    ) {
      return;
    }
    deny.mutate({ companyId: row.companyId });
  }

  return (
    <Card>
      <H2>Employers awaiting review</H2>
      <p className="mt-2 text-sm text-steel">
        Employers can sign up and pay on their own. After payment, review each
        company and approve or deny. Approve to keep them on the schedule and
        resume list; deny removes their account and event data. The system does{" "}
        <strong>not</strong> issue refunds — handle Square/refunds yourself
        when denying a paid company.
      </p>
      {!isSearching && approvedRows.length > 0 && (
        <div className="mt-4">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => setShowApproved((v) => !v)}
          >
            {showApproved
              ? "Hide approved companies"
              : `View all approved (${approvedRows.length})`}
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
      <ul className="mt-4 flex flex-col gap-3">
        {rows.map((row) => (
          <EmployerCard
            key={row.companyId}
            row={row}
            onApprove={() => approve.mutate({ companyId: row.companyId })}
            onDeny={() => confirmDeny(row)}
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
          />
        ))}
      </ul>
      {!list.isPending && rows.length === 0 && (
        <p className="mt-4 text-sm text-steel">
          {isSearching
            ? "No matches."
            : showApproved
              ? "No employers on file."
              : "No employers awaiting review."}
        </p>
      )}
    </Card>
  );
}