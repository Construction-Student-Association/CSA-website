"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";

import EmployerProfileForm from "@/app/construction-connections/employer/employer-profile-form";
import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, H3, Section } from "@/app/_components/ui";
import { companyLogoUrl } from "@/lib/company-website";
import { api } from "@/trpc/react";

type SponsorshipTier = "SILVER" | "GOLD" | "PLATINUM";

type ScheduleSlotPill = {
  id: string;
  label: string;
  isBreak: boolean;
  studentName: string | null;
};

type ResumeRow = {
  id: string;
  fullName: string;
  major: string;
  gradYear: number | null;
  timeSlotLabel: string;
  tableNumbers: number[];
};

function EmployerTableSchedule({
  tableNumber,
  name,
  slots,
  tableResumes,
  showTableHeading,
  multiTable,
}: {
  tableNumber: number;
  name: string;
  slots: ScheduleSlotPill[];
  tableResumes: ResumeRow[];
  showTableHeading: boolean;
  multiTable: boolean;
}) {
  return (
    <div
      className={
        showTableHeading
          ? "rounded-2xl border border-line bg-mist/20 p-4"
          : undefined
      }
    >
      {showTableHeading && <H3>{name}</H3>}
      <div className={showTableHeading ? "mt-3 mb-4" : "mb-4"}>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          disabled={tableResumes.length === 0}
          onClick={() => {
            window.location.href = multiTable
              ? `/api/resumes/download-all?table=${tableNumber}`
              : "/api/resumes/download-all";
          }}
        >
          {multiTable
            ? `Download Table ${tableNumber} resumes`
            : "Download resumes"}
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {slots.length === 0 ? (
          <p className="text-sm text-steel">No interview times yet.</p>
        ) : (
          slots.map((slot) => {
            if (slot.isBreak) {
              return (
                <span
                  key={slot.id}
                  className="inline-block rounded-full bg-mist px-3 py-1.5 text-sm font-medium text-steel"
                >
                  {slot.label}
                </span>
              );
            }
            if (slot.studentName) {
              return (
                <span
                  key={slot.id}
                  className="inline-block rounded-full bg-[#2f9e44]/15 px-3 py-1.5 text-sm font-semibold text-[#2f9e44]"
                  title={slot.studentName}
                >
                  {slot.label} · {slot.studentName}
                </span>
              );
            }
            return (
              <span
                key={slot.id}
                className="inline-block rounded-full border border-line bg-white px-3 py-1.5 text-sm font-medium text-steel"
              >
                {slot.label}
              </span>
            );
          })
        )}
      </div>
      {tableResumes.length > 0 && (
        <ul className="mt-4 divide-y divide-line border-t border-line pt-3">
          {tableResumes.map((r) => (
            <li
              key={`${tableNumber}-${r.id}`}
              className="flex flex-wrap items-center justify-between gap-3 py-3"
            >
              <div>
                <p className="font-semibold text-steel-dark">{r.fullName}</p>
                <p className="text-sm text-steel">
                  {[r.major, r.gradYear, r.timeSlotLabel]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => {
                  window.location.href = `/api/resumes/${r.id}`;
                }}
              >
                Download
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function useCountdown(expiresAt: string | Date | null | undefined) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!expiresAt) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [expiresAt]);

  return useMemo(() => {
    if (!expiresAt) return null;
    const ms = new Date(expiresAt).getTime() - now;
    if (ms <= 0) return "0:00";
    const totalSec = Math.floor(ms / 1000);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  }, [expiresAt, now]);
}

export default function EmployerDashboardPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const userId = session?.user?.id;
  const role = session?.user?.role;
  const utils = api.useUtils();
  const isEmployer = status === "authenticated" && role === "EMPLOYER";

  useEffect(() => {
    if (!userId) return;
    void utils.invalidate();
  }, [userId, utils]);

  const [tier, setTier] = useState<SponsorshipTier | "">("");
  const [editingProfile, setEditingProfile] = useState(false);

  const dash = api.sponsorship.getDashboard.useQuery(undefined, {
    enabled: isEmployer,
    refetchInterval: 10_000,
  });

  const resumes = api.sponsorship.listResumes.useQuery(undefined, {
    enabled: isEmployer && !!dash.data?.sponsorship,
  });

  const interviewSchedule = api.sponsorship.getInterviewSchedule.useQuery(
    undefined,
    {
      enabled: isEmployer && !!dash.data?.sponsorship,
      refetchInterval: 15_000,
    },
  );

  const selectTier = api.sponsorship.selectTier.useMutation({
    onSuccess: async () => {
      await utils.sponsorship.getDashboard.invalidate();
      router.push("/construction-connections/employer/pay");
    },
  });

  const cancelHold = api.sponsorship.cancelHold.useMutation({
    onSuccess: async () => {
      setTier("");
      await utils.sponsorship.getDashboard.invalidate();
    },
  });

  const countdown = useCountdown(dash.data?.hold?.expiresAt);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/construction-connections/employer/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated" && role === "STUDENT") {
      router.replace("/construction-connections/student/schedule");
    }
  }, [status, role, router]);

  useEffect(() => {
    if (dash.error?.data?.code === "PRECONDITION_FAILED") {
      router.replace("/construction-connections/employer/onboarding");
    }
  }, [dash.error, router]);

  if (
    status === "loading" ||
    (status === "authenticated" && role === "STUDENT") ||
    (isEmployer && dash.isPending)
  ) {
    return (
      <>
        <PageHero title="Employer dashboard" />
        <Section>
          <p>Loading…</p>
        </Section>
      </>
    );
  }

  if (dash.isError) {
    return (
      <>
        <PageHero title="Employer dashboard" />
        <Section>
          <Card>
            <H2>Couldn’t load sponsorship</H2>
            <p className="mb-4 text-csa-red">{dash.error.message}</p>
            <Button href="/construction-connections/employer/onboarding">
              Complete employer registration
            </Button>
          </Card>
        </Section>
      </>
    );
  }

  if (!dash.data) {
    return (
      <>
        <PageHero title="Employer dashboard" />
        <Section>
          <p className="text-csa-red">Could not load dashboard.</p>
        </Section>
      </>
    );
  }

  const { employer, event, hold, sponsorship, tiers } = dash.data;

  const logoBackgroundSrc = employer.company.logoObjectKey
    ? `${companyLogoUrl(employer.company.id)}?v=${encodeURIComponent(employer.company.logoObjectKey)}`
    : null;

  if (editingProfile) {
    return (
      <>
        <PageHero
          title="Edit your information"
          backgroundSrc={logoBackgroundSrc}
        />
        <EmployerProfileForm onDone={() => setEditingProfile(false)} />
      </>
    );
  }

  return (
    <>
      <PageHero
        title="Employer dashboard"
        backgroundSrc={logoBackgroundSrc}
      />
      <Section className="flex flex-col gap-5">
        <Card>
          <H2>{employer.company.name}</H2>
          <p className="mb-1">Welcome, {employer.representative1}.</p>
          <p className="text-steel">
            {event.name} · Tables remaining:{" "}
            <strong>{event.tablesRemaining}</strong> / {event.totalTables}
          </p>
          <div className="mt-4">
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => setEditingProfile(true)}
            >
              Edit your information
            </Button>
          </div>
        </Card>

        {sponsorship ? (
          <Card>
            <H2>Registration complete</H2>
            <p className="mb-2">
              Tier: <strong>{sponsorship.tier}</strong> · Tables:{" "}
              <strong>{sponsorship.tables}</strong>
            </p>

            <H3>Interview schedule</H3>
            <p className="mb-4 text-steel">
              Timeslots for your company
              {(sponsorship.tables ?? 1) > 1
                ? " — each table is listed separately"
                : ""}
              . Booked student names appear on each pill.
            </p>

            {(interviewSchedule.isPending || resumes.isPending) && (
              <p className="mb-4 text-steel">Loading schedule…</p>
            )}
            {interviewSchedule.isError && (
              <p className="mb-4 text-csa-red">
                {interviewSchedule.error.message}
              </p>
            )}
            {resumes.isError && (
              <p className="mb-4 text-csa-red">{resumes.error.message}</p>
            )}

            {resumes.data && (
              <div className="mb-6">
                <Button
                  type="button"
                  disabled={resumes.data.resumes.length === 0}
                  onClick={() => {
                    window.location.href = "/api/resumes/download-all";
                  }}
                >
                  Download all resumes
                </Button>
              </div>
            )}

            {interviewSchedule.data &&
              (() => {
                const tables = interviewSchedule.data.tables;
                const resumeData = resumes.data;
                const split = tables.length > 1;

                if (tables.length === 0) {
                  return (
                    <p className="text-steel">
                      Your interview grid will appear after slots are set up.
                    </p>
                  );
                }

                return (
                  <div
                    className={
                      split ? "flex flex-col gap-8 lg:gap-10" : undefined
                    }
                  >
                    {tables.map((table) => (
                      <EmployerTableSchedule
                        key={table.tableNumber}
                        tableNumber={table.tableNumber}
                        name={table.name}
                        slots={table.slots}
                        tableResumes={
                          resumeData?.resumes.filter((r) =>
                            r.tableNumbers.includes(table.tableNumber),
                          ) ?? []
                        }
                        showTableHeading={split}
                        multiTable={split}
                      />
                    ))}
                  </div>
                );
              })()}
          </Card>
        ) : hold ? (
          <Card>
            <H2>Tables on hold</H2>
            <p className="mb-2">
              {hold.tier} · {hold.tables} table{hold.tables === 1 ? "" : "s"}
            </p>
            <p className="mb-4">
              Time left to pay: <strong>{countdown ?? "…"}</strong>
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="/construction-connections/employer/pay">
                Continue to payment
              </Button>
              <Button
                type="button"
                variant="ghost"
                loading={cancelHold.isPending}
                onClick={() => cancelHold.mutate()}
              >
                Cancel hold
              </Button>
            </div>
          </Card>
        ) : (
          <Card>
            <H2>Sponsorship Level</H2>
            <ul className="mt-4 space-y-6">
              {tiers.map((t) => (
                <li key={t.tier}>
                  <H3>
                    {t.label} — {t.priceLabel}
                  </H3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-steel">
                    {t.benefits.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>

            <div className="mt-8 max-w-md">
              <label className="flex flex-col gap-1">
                <span className="font-semibold text-steel-dark">
                  Select Sponsorship
                </span>
                <span className="text-sm text-steel">
                  Reserves your table(s) for 15 minutes while you pay.
                </span>
                <select
                  className="mt-1 rounded border border-steel px-3 py-2"
                  value={tier}
                  onChange={(e) =>
                    setTier(e.target.value as SponsorshipTier | "")
                  }
                >
                  <option value="">Select a level…</option>
                  {tiers.map((t) => (
                    <option key={t.tier} value={t.tier}>
                      {t.label} ({t.priceLabel}) — {t.tables} table
                      {t.tables === 1 ? "" : "s"}
                    </option>
                  ))}
                </select>
              </label>

              {selectTier.error && (
                <p className="mt-3 text-csa-red">{selectTier.error.message}</p>
              )}

              <div className="mt-4">
                <Button
                  type="button"
                  disabled={!tier}
                  loading={selectTier.isPending}
                  loadingLabel="Loading…"
                  onClick={() => {
                    if (!tier) return;
                    selectTier.mutate({ tier });
                  }}
                >
                  Reserve tables & pay
                </Button>
              </div>
            </div>
          </Card>
        )}
      </Section>
    </>
  );
}