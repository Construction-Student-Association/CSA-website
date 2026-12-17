"use client";

import { useState } from "react";

import Button from "@/app/_components/button";
import ConfirmDialog from "@/app/_components/confirm-dialog";
import { Card, H2, H3 } from "@/app/_components/ui";
import { api } from "@/trpc/react";

type StudentListItem = {
  userId: string;
  registrationId: string | null;
  fullName: string;
  email: string | null;
  majorLabel: string;
  gradYear: number | null;
  bookingCount: number;
  hasResume: boolean;
  bookings?: { companyName: string; timeLabel: string }[];
};

function StudentListCard({
  s,
  editingUserId,
  onEdit,
  showBookingDetails,
  editEmail,
  setEditEmail,
  editPassword,
  setEditPassword,
  editConfirm,
  setEditConfirm,
  accountError,
  onSave,
  onCancel,
  savePending,
  onDelete,
  deletePending,
}: {
  s: StudentListItem;
  editingUserId: string | null;
  onEdit: () => void;
  showBookingDetails: boolean;
  editEmail: string;
  setEditEmail: (v: string) => void;
  editPassword: string;
  setEditPassword: (v: string) => void;
  editConfirm: string;
  setEditConfirm: (v: string) => void;
  accountError: string | null;
  onSave: () => void;
  onCancel: () => void;
  savePending: boolean;
  onDelete: () => void;
  deletePending: boolean;
}) {
  return (
    <li className="rounded-xl border border-line bg-mist/20 p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-head text-lg font-bold text-steel-dark">
            {s.fullName}
          </p>
          <p className="text-sm text-steel">{s.email}</p>
          <p className="text-sm text-steel">
            {s.majorLabel} · {s.gradYear ?? "—"} · {s.bookingCount} bookings
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {s.hasResume && s.registrationId && (
            <Button
              href={`/api/admin/resumes/${s.registrationId}`}
              size="sm"
              variant="ghost"
            >
              Download resume
            </Button>
          )}
          <Button type="button" size="sm" variant="ghost" onClick={onEdit}>
            Edit login
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            loading={deletePending}
            onClick={onDelete}
          >
            Delete
          </Button>
        </div>
      </div>
      {showBookingDetails && s.bookings && s.bookings.length > 0 && (
        <ul className="mt-3 text-sm text-steel">
          {s.bookings.map((b, i) => (
            <li key={i}>
              {b.timeLabel} — {b.companyName}
            </li>
          ))}
        </ul>
      )}

      {editingUserId === s.userId && (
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
            <p className="mt-2 text-sm text-csa-red">{accountError}</p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              loading={savePending}
              onClick={onSave}
            >
              Save
            </Button>
            <Button type="button" size="sm" variant="ghost" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </div>
      )}
    </li>
  );
}

export default function AdminStudentLookup() {
  const utils = api.useUtils();
  const [mode, setMode] = useState<"search" | "all">("search");
  const [query, setQuery] = useState("");
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editEmail, setEditEmail] = useState("");
  const [editPassword, setEditPassword] = useState("");
  const [editConfirm, setEditConfirm] = useState("");
  const [accountError, setAccountError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<StudentListItem | null>(
    null,
  );

  const trimmed = query.trim();
  const results = api.admin.searchRegisteredStudents.useQuery(
    { query: trimmed },
    { enabled: mode === "search" && trimmed.length >= 2 },
  );
  const allStudents = api.admin.listRegisteredStudents.useQuery(undefined, {
    enabled: mode === "all",
  });

  const updateAccount = api.admin.updateStudentAccount.useMutation({
    onSuccess: async () => {
      await utils.admin.searchRegisteredStudents.invalidate();
      await utils.admin.listRegisteredStudents.invalidate();
      setEditingUserId(null);
      setEditPassword("");
      setEditConfirm("");
    },
  });

  const deleteStudent = api.admin.deleteRegisteredStudent.useMutation({
    onSuccess: async () => {
      await utils.admin.searchRegisteredStudents.invalidate();
      await utils.admin.listRegisteredStudents.invalidate();
      await utils.admin.studentDashboardMetrics.invalidate();
      setEditingUserId(null);
    },
  });

  function requestDeleteStudent(s: StudentListItem) {
    setDeleteTarget(s);
  }

  function startEdit(userId: string, email: string | null) {
    setEditingUserId(userId);
    setEditEmail(email ?? "");
    setEditPassword("");
    setEditConfirm("");
    setAccountError(null);
  }

  function saveAccount(userId: string) {
    setAccountError(null);
    if (editPassword && editPassword !== editConfirm) {
      setAccountError("Passwords do not match.");
      return;
    }
    updateAccount.mutate(
      {
        userId,
        email: editEmail || undefined,
        password: editPassword || undefined,
        confirmPassword: editConfirm || undefined,
      },
      { onError: (e) => setAccountError(e.message) },
    );
  }

  const searchItems: StudentListItem[] =
    results.data?.map((s) => ({
      userId: s.userId,
      registrationId: s.registrationId,
      fullName: s.fullName,
      email: s.email,
      majorLabel: s.majorLabel,
      gradYear: s.gradYear,
      bookingCount: s.bookingCount,
      hasResume: s.hasResume,
      bookings: s.bookings,
    })) ?? [];

  const allItems: StudentListItem[] =
    allStudents.data?.map((s) => ({
      userId: s.userId,
      registrationId: s.registrationId,
      fullName: s.fullName,
      email: s.email,
      majorLabel: s.majorLabel,
      gradYear: s.gradYear,
      bookingCount: s.bookingCount,
      hasResume: s.hasResume,
    })) ?? [];

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <H2>Find a student</H2>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant={mode === "search" ? "solid" : "ghost"}
            onClick={() => {
              setMode("search");
              setEditingUserId(null);
            }}
          >
            Search
          </Button>
          <Button
            type="button"
            size="sm"
            variant={mode === "all" ? "solid" : "ghost"}
            onClick={() => {
              setMode("all");
              setQuery("");
              setEditingUserId(null);
            }}
          >
            View all students
          </Button>
        </div>
      </div>
      <p className="mt-1 text-sm text-steel">
        {mode === "search"
          ? "Search by name or email. Profile fields are edited by the student on their schedule page."
          : "Every registered student (one row each). Use search for booking detail per company."}
      </p>

      {mode === "search" && (
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="At least 2 characters…"
          className="mt-4 w-full max-w-md rounded border border-steel px-3 py-2 text-sm"
          autoComplete="off"
        />
      )}

      {mode === "search" && trimmed.length >= 2 && results.isPending && (
        <p className="mt-3 text-sm text-steel">Searching…</p>
      )}
      {mode === "search" && trimmed.length >= 2 && results.data?.length === 0 && (
        <p className="mt-3 text-sm text-steel">No matches.</p>
      )}

      {mode === "all" && allStudents.isPending && (
        <p className="mt-3 text-sm text-steel">Loading…</p>
      )}
      {mode === "all" && allStudents.data?.length === 0 && (
        <p className="mt-3 text-sm text-steel">No students registered yet.</p>
      )}

      {mode === "search" && searchItems.length > 0 && (
        <ul className="mt-4 flex flex-col gap-4">
          {searchItems.map((s) => (
            <StudentListCard
              key={s.userId}
              s={s}
              showBookingDetails
              editingUserId={editingUserId}
              onEdit={() => startEdit(s.userId, s.email)}
              editEmail={editEmail}
              setEditEmail={setEditEmail}
              editPassword={editPassword}
              setEditPassword={setEditPassword}
              editConfirm={editConfirm}
              setEditConfirm={setEditConfirm}
              accountError={accountError}
              onSave={() => saveAccount(s.userId)}
              onCancel={() => setEditingUserId(null)}
              savePending={updateAccount.isPending}
              onDelete={() => requestDeleteStudent(s)}
              deletePending={deleteStudent.isPending}
            />
          ))}
        </ul>
      )}

      {mode === "all" && allItems.length > 0 && (
        <ul className="mt-4 flex max-h-[28rem] flex-col gap-3 overflow-y-auto">
          {allItems.map((s) => (
            <StudentListCard
              key={s.userId}
              s={s}
              showBookingDetails={false}
              editingUserId={editingUserId}
              onEdit={() => startEdit(s.userId, s.email)}
              editEmail={editEmail}
              setEditEmail={setEditEmail}
              editPassword={editPassword}
              setEditPassword={setEditPassword}
              editConfirm={editConfirm}
              setEditConfirm={setEditConfirm}
              accountError={accountError}
              onSave={() => saveAccount(s.userId)}
              onCancel={() => setEditingUserId(null)}
              savePending={updateAccount.isPending}
              onDelete={() => requestDeleteStudent(s)}
              deletePending={deleteStudent.isPending}
            />
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete student"
        danger
        confirmLabel="Delete"
        loading={deleteStudent.isPending}
        message={
          deleteTarget
            ? `Delete student ${deleteTarget.fullName} (${deleteTarget.email ?? "no email"})?\n\nThis permanently removes their account, event registration, resume, and interview bookings. This cannot be undone.`
            : ""
        }
        onCancel={() => {
          if (deleteStudent.isPending) return;
          setDeleteTarget(null);
        }}
        onConfirm={() => {
          if (!deleteTarget) return;
          deleteStudent.mutate(
            { userId: deleteTarget.userId },
            { onSettled: () => setDeleteTarget(null) },
          );
        }}
      />
    </Card>
  );
}