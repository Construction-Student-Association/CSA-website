"use client";

import { keepPreviousData } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";

import StudentPortalOffseason from "@/app/construction-connections/student/_components/student-portal-offseason";
import StudentRegistrationClosed from "@/app/construction-connections/student/_components/student-registration-closed";
import StudentScheduleBoard from "@/app/construction-connections/student/_components/student-schedule-board";
import StudentScheduleLocked from "@/app/construction-connections/student/_components/student-schedule-locked";
import type { ScheduleBoardCompany } from "@/app/construction-connections/student/_components/student-schedule-board";
import StudentProfileForm from "@/app/construction-connections/student/student-profile-form";

import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, Section } from "@/app/_components/ui";
import { api } from "@/trpc/react";

type StudentPortalPhase = "REGISTRATION" | "SCHEDULE_LOCKED" | "OFFSEASON";

function StudentSchedulePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isEdit = searchParams.get("edit") === "1";

  const { data: session, status } = useSession();
  const utils = api.useUtils();
  const userId = session?.user?.id;

  const clearEditParam = () => {
    router.replace("/construction-connections/student/schedule");
  };

  const [slotErrors, setSlotErrors] = useState<Record<string, string>>({});

  const isStudent =
    status === "authenticated" && session?.user?.role === "STUDENT";

  const registrationPage = api.student.getRegistrationPage.useQuery(undefined, {
    enabled: isStudent && !!userId,
    staleTime: 0,
  });

  const portalPhase: StudentPortalPhase =
    registrationPage.data?.portalPhase ?? "REGISTRATION";
  const hasEventRegistration = Boolean(registrationPage.data?.registration);
  const canRegisterForEvent = portalPhase === "REGISTRATION";
  const showProfileForm =
    (isEdit && hasEventRegistration) ||
    (canRegisterForEvent &&
      registrationPage.isSuccess &&
      (isEdit || !hasEventRegistration));

  useEffect(() => {
    if (!userId) return;
    void utils.student.getScheduleBoard.invalidate();
    void utils.student.getRegistrationPage.invalidate();
  }, [userId, utils]);

  const board = api.student.getScheduleBoard.useQuery(undefined, {
    enabled:
      isStudent &&
      !!userId &&
      hasEventRegistration &&
      !isEdit &&
      portalPhase === "REGISTRATION",
    refetchInterval: 10_000,
    staleTime: 5_000,
    placeholderData: keepPreviousData,
  });

  const companies = useMemo(
    () => (board.data?.companies ?? []) as ScheduleBoardCompany[],
    [board.data?.companies],
  );

  const slotToCompanyId = useMemo(() => {
    const map = new Map<string, string>();
    for (const company of companies) {
      for (const slot of company.slots) {
        map.set(slot.id, company.id);
      }
    }
    return map;
  }, [companies]);

  const toggle = api.student.toggleSlotBooking.useMutation({
    onSuccess: () => {
      void utils.student.getScheduleBoard.invalidate();
      void utils.student.getRegistrationPage.invalidate();
    },
    onSettled: () => {
      void utils.student.getScheduleBoard.invalidate();
      void utils.student.getRegistrationPage.invalidate();
    },
    onError: (err: { message: string }, { slotId }: { slotId: string }) => {
      const companyId = slotToCompanyId.get(slotId);
      if (!companyId) return;
      setSlotErrors((prev) => ({ ...prev, [companyId]: err.message }));
    },
  });

  const clearCompanyError = useCallback(
    (companyId: string) => {
      setSlotErrors((prev) => {
        if (!prev[companyId]) return prev;
        const next = { ...prev };
        delete next[companyId];
        return next;
      });
    },
    [],
  );

  const handleToggleSlot = useCallback(
    (slotId: string) => {
      const companyId = slotToCompanyId.get(slotId);
      if (companyId) clearCompanyError(companyId);
      toggle.mutate({ slotId });
    },
    [slotToCompanyId, toggle, clearCompanyError],
  );

  const handleSubmitCompanySelection = useCallback(
    (companyId: string, slotId: string | null) => {
      clearCompanyError(companyId);
      const company = companies.find((c) => c.id === companyId);
      if (!company) return;
      const mine = company.slots.find((s) => s.isMine);

      if (slotId === null) {
        if (mine) toggle.mutate({ slotId: mine.id });
        return;
      }
      if (mine?.id === slotId) return;

      if (mine && mine.id !== slotId) {
        void (async () => {
          try {
            await toggle.mutateAsync({ slotId: mine.id });
            await toggle.mutateAsync({ slotId });
          } catch {
            /* onError sets slotErrors */
          }
        })();
        return;
      }

      toggle.mutate({ slotId });
    },
    [companies, toggle, clearCompanyError],
  );

  const busySlotId =
    toggle.isPending && toggle.variables ? toggle.variables.slotId : null;
  const busyCompanyId = busySlotId
    ? (slotToCompanyId.get(busySlotId) ?? null)
    : null;

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/construction-connections/student/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated" && session?.user?.role === "EMPLOYER") {
      router.replace("/construction-connections/employer/dashboard");
    }
  }, [status, session?.user?.role, router]);

  const needsBoard =
    portalPhase === "REGISTRATION" && hasEventRegistration && !isEdit;

  const initialLoading =
    status === "loading" ||
    (isStudent && registrationPage.isPending) ||
    (isStudent && needsBoard && board.isPending && !board.data);

  if (initialLoading) {
    return (
      <>
        <PageHero title="Your schedule" />
        <Section>
          <Card>Loading…</Card>
        </Section>
      </>
    );
  }

  if (showProfileForm) {
    return (
      <>
        <PageHero
          title={isEdit ? "Edit your information" : "Company schedule"}
        />
        <StudentProfileForm
          mode={isEdit ? "edit" : "register"}
          onDone={clearEditParam}
        />
      </>
    );
  }

  if (portalPhase === "OFFSEASON") {
    return (
      <>
        <PageHero title="Construction Connections" />
        <StudentPortalOffseason
          eventName={registrationPage.data?.event.name ?? "Construction Connections"}
          nextEventDateLabel={
            registrationPage.data?.nextEventDateLabel ?? null
          }
        />
      </>
    );
  }

  if (portalPhase === "SCHEDULE_LOCKED" && !hasEventRegistration) {
    return (
      <>
        <PageHero title="Construction Connections" />
        <StudentRegistrationClosed />
      </>
    );
  }

  if (portalPhase === "SCHEDULE_LOCKED" && hasEventRegistration) {
    const bookings = (registrationPage.data?.myBookings ?? []).map((b) => ({
      ...b,
      startsAt: new Date(b.startsAt),
      endsAt: new Date(b.endsAt),
    }));
    return (
      <>
        <PageHero title="Your schedule" />
        <StudentScheduleLocked
          eventName={registrationPage.data?.event.name ?? "Construction Connections"}
          eventStartsAt={
            registrationPage.data?.event.startsAt
              ? new Date(registrationPage.data.event.startsAt)
              : null
          }
          bookings={bookings}
          onEditProfile={() =>
            router.push("/construction-connections/student/schedule?edit=1")
          }
        />
      </>
    );
  }

  if (board.isError) {
    return (
      <>
        <PageHero title="Your schedule" />
        <Section>
          <Card>
            <p className="mb-4 text-csa-red">{board.error.message}</p>
            <Button href="/construction-connections/student/login">
              Student login
            </Button>
          </Card>
        </Section>
      </>
    );
  }

  if (!board.data) {
    return null;
  }

  const data = board.data;
  const myBookings = (data.myBookings ?? []).map((b) => ({
    ...b,
    startsAt: new Date(b.startsAt),
    endsAt: new Date(b.endsAt),
  }));

  return (
    <>
      <PageHero title="Your schedule" />
      <StudentScheduleBoard
        employerCount={companies.length}
        maxSlots={data.maxSlots}
        bookingCount={data.myBookingCount}
        bookings={myBookings}
        companies={companies}
        onEditProfile={() =>
          router.push("/construction-connections/student/schedule?edit=1")
        }
        onToggleSlot={handleToggleSlot}
        onSubmitCompanySelection={handleSubmitCompanySelection}
        slotErrors={slotErrors}
        busyCompanyId={busyCompanyId}
        busySlotId={busySlotId}
      />
    </>
  );
}

export default function StudentScheduleRoute() {
  return (
    <Suspense
      fallback={
        <>
          <PageHero title="Your schedule" />
          <Section>
            <Card>Loading…</Card>
          </Section>
        </>
      }
    >
      <StudentSchedulePage />
    </Suspense>
  );
}