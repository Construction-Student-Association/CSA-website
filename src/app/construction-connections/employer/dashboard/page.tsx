"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";

import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, H3, Section } from "@/app/_components/ui";
import { api } from "@/trpc/react";

type SponsorshipTier = "SILVER" | "GOLD" | "PLATINUM";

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
  const { status } = useSession();
  const utils = api.useUtils();
  const [tier, setTier] = useState<SponsorshipTier | "">("");

  const dash = api.sponsorship.getDashboard.useQuery(undefined, {
    enabled: status === "authenticated",
    refetchInterval: 10_000,
  });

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
    if (dash.error?.data?.code === "PRECONDITION_FAILED") {
      router.replace("/construction-connections/employer/onboarding");
    }
  }, [dash.error, router]);

  if (status === "loading" || (status === "authenticated" && dash.isPending)) {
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

  return (
    <>
      <PageHero title="Employer dashboard" />
      <Section className="flex flex-col gap-5">
        <Card>
          <H2>{employer.company.name}</H2>
          <p className="mb-1">Welcome, {employer.representative1}.</p>
          <p className="text-steel">
            {event.name} · Tables remaining:{" "}
            <strong>{event.tablesRemaining}</strong> / {event.totalTables}
          </p>
        </Card>

        {sponsorship ? (
          <Card>
            <H2>Registration complete</H2>
            <p className="mb-2">
              Tier: <strong>{sponsorship.tier}</strong> · Tables:{" "}
              <strong>{sponsorship.tables}</strong>
            </p>
            <H3>Resumes</H3>
            <p className="text-steel">
              {sponsorship.tier === "SILVER"
                ? "You’ll see resumes from students who signed up with your company."
                : "You’ll see all student resumes."}{" "}
              Download UI comes next. Ads come later.
            </p>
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
                disabled={cancelHold.isPending}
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
                  disabled={!tier || selectTier.isPending}
                  onClick={() => {
                    if (!tier) return;
                    selectTier.mutate({ tier });
                  }}
                >
                  {selectTier.isPending
                    ? "Reserving…"
                    : "Reserve tables & pay"}
                </Button>
              </div>
            </div>
          </Card>
        )}
      </Section>
    </>
  );
}