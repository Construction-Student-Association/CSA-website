import type { Metadata } from "next";

import ConnectionsAbout from "@/app/construction-connections/_components/connections-about";
import ConnectionsFaq from "@/app/construction-connections/_components/connections-faq";
import ConnectionsHero from "@/app/construction-connections/_components/connections-hero";
import ConnectionsPrepare from "@/app/construction-connections/_components/connections-prepare";
import ConnectionsRoleCard from "@/app/construction-connections/_components/connections-role-card";
import { Section, twoColumns } from "@/app/_components/ui";
import { formatEventDateTime } from "@/lib/event-timezone";
import { api } from "@/trpc/server";

export const metadata: Metadata = { title: "Construction Connections" };

/** Always recompute open/closed windows from the latest event settings. */
export const dynamic = "force-dynamic";

export default async function ConstructionConnections() {
  const info = await api.cc.publicLanding();

  const eventDateLabel =
    info.eventStartsAt != null
      ? formatEventDateTime(info.eventStartsAt) +
        (info.eventEndsAt
          ? ` – ${formatEventDateTime(info.eventEndsAt)}`
          : "")
      : null;

  return (
    <>
      <ConnectionsHero
        eventName={info.eventName}
        eventDateLabel={eventDateLabel}
        registration={{
          studentOpen: info.studentOpen,
          employerOpen: info.employerOpen,
          studentOpensAt: info.studentRegistrationOpensAt,
          studentClosesAt: info.studentRegistrationClosesAt,
          employerOpensAt: info.employerRegistrationOpensAt,
          employerClosesAt: info.employerRegistrationClosesAt,
        }}
      >
        <div className={`grid gap-4 ${twoColumns}`}>
          <ConnectionsRoleCard
            role="student"
            signupOpen={info.studentSignupOpen}
            signupHref="/construction-connections/student/signup"
            loginHref="/construction-connections/student/login"
          />
          <ConnectionsRoleCard
            role="employer"
            signupOpen={info.employerSignupOpen}
            signupHref="/construction-connections/employer/signup"
            loginHref="/construction-connections/employer/login"
          />
        </div>
      </ConnectionsHero>

      <ConnectionsAbout />

      <Section mist>
        <ConnectionsPrepare />
      </Section>

      <Section>
        <ConnectionsFaq />
      </Section>
    </>
  );
}