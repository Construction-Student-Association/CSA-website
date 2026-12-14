"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSession } from "next-auth/react";

import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, Section } from "@/app/_components/ui";
import { api } from "@/trpc/react";

import {
  EmployerSquareCard,
  type SquareCard,
} from "./employer-square-card";

function useCountdown(expiresAt: string | Date | null | undefined) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!expiresAt) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [expiresAt]);

  return useMemo(() => {
    if (!expiresAt) return { label: null as string | null, expired: false };
    const ms = new Date(expiresAt).getTime() - now;
    if (ms <= 0) return { label: "0:00", expired: true };
    const totalSec = Math.floor(ms / 1000);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return {
      label: `${m}:${s.toString().padStart(2, "0")}`,
      expired: false,
    };
  }, [expiresAt, now]);
}

export default function EmployerPayPage() {
  const router = useRouter();
  const { status } = useSession();
  const utils = api.useUtils();
  const cardRef = useRef<SquareCard | null>(null);
  const [squareReady, setSquareReady] = useState(false);
  const [uiError, setUiError] = useState<string | null>(null);
  const [completing, setCompleting] = useState(false);

  const dash = api.sponsorship.getDashboard.useQuery(undefined, {
    enabled: status === "authenticated",
    // Polling re-created `hold` objects and was re-mounting Square's card iframe.
    refetchInterval: false,
    refetchOnWindowFocus: false,
    staleTime: 60_000,
  });

  const createPayment = api.sponsorship.createPayment.useMutation({
    onSuccess: async () => {
      setCompleting(true);
      setUiError(null);
      try {
        await utils.sponsorship.getDashboard.invalidate();
        await utils.sponsorship.listResumes.invalidate();
        const fresh = await utils.sponsorship.getDashboard.fetch();
        if (!fresh.sponsorship) {
          setCompleting(false);
          setUiError(
            "Payment went through, but confirmation is still pending. Refresh the dashboard in a moment.",
          );
          return;
        }
        router.replace("/construction-connections/employer/dashboard");
      } catch (e) {
        setCompleting(false);
        setUiError(
          e instanceof Error
            ? e.message
            : "Payment succeeded, but we couldn’t confirm it yet.",
        );
      }
    },
  });

  const busy = createPayment.isPending || completing;

  const { label: countdown, expired } = useCountdown(
    dash.data?.hold?.expiresAt,
  );

  const holdId = dash.data?.hold?.id;

  const onSquareReady = useCallback((ready: boolean) => {
    setSquareReady(ready);
  }, []);

  const onSquareError = useCallback((message: string | null) => {
    setUiError(message);
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/construction-connections/employer/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (expired && !busy) {
      setUiError("Your table hold expired. Go back and select a level again.");
      setSquareReady(false);
    }
  }, [expired, busy]);

  if (status === "loading" || dash.isLoading) {
    return (
      <>
        <PageHero title="Payment" />
        <Section>
          <p>Loading…</p>
        </Section>
      </>
    );
  }

  if (busy) {
    return (
      <>
        <PageHero title="Payment" />
        <Section>
          <Card>
            <H2>Processing payment…</H2>
            <p className="text-steel">
              Please wait while we confirm with Square. Don’t close this page.
            </p>
          </Card>
        </Section>
      </>
    );
  }

  if (!dash.data?.hold || !holdId) {
    return (
      <>
        <PageHero title="Payment" />
        <Section>
          <Card>
            <H2>No active hold</H2>
            <p className="mb-4">
              Select a sponsorship level on the dashboard first.
            </p>
            <Button href="/construction-connections/employer/dashboard">
              Back to dashboard
            </Button>
          </Card>
        </Section>
      </>
    );
  }

  const hold = dash.data.hold;
  const tierMeta = dash.data.tiers.find((t) => t.tier === hold.tier);
  const squareDisabled = expired;

  return (
    <>
      <PageHero title="Payment" />

      <Section className="flex flex-col gap-5">
        <div className="text-center">
          <p className="mb-2 text-sm tracking-wide text-steel uppercase">
            Time left to complete payment
          </p>
          <p className="font-head text-6xl font-bold text-csa-red tabular-nums sm:text-7xl">
            {countdown ?? "…"}
          </p>
        </div>

        <Card>
          <H2>Pay for {hold.tier}</H2>
          <p className="mb-4">
            {tierMeta?.priceLabel} · {hold.tables} table
            {hold.tables === 1 ? "" : "s"}
          </p>

          <p className="mb-4 text-steel">
            Sandbox test card: 4111 1111 1111 1111 · any future expiry · any CVV
            · any ZIP
          </p>

          <EmployerSquareCard
            holdId={holdId}
            disabled={squareDisabled}
            cardRef={cardRef}
            onReadyChange={onSquareReady}
            onError={onSquareError}
          />

          {(uiError ?? createPayment.error) && (
            <p className="mb-3 text-csa-red">
              {uiError ?? createPayment.error?.message}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <Button
              type="button"
              loading={busy}
              disabled={!squareReady || expired}
              onClick={() => {
                void (async () => {
                  setUiError(null);
                  if (!cardRef.current) return;
                  const result = await cardRef.current.tokenize();
                  if (result.status !== "OK" || !result.token) {
                    setUiError(
                      result.errors?.[0]?.message ??
                        "Card tokenization failed",
                    );
                    return;
                  }
                  createPayment.mutate({ sourceId: result.token });
                })();
              }}
            >
              Pay now
            </Button>
            <Button
              href="/construction-connections/employer/dashboard"
              variant="ghost"
            >
              Back
            </Button>
          </div>
        </Card>
      </Section>
    </>
  );
}