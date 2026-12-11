import type { Metadata } from "next";

import ConnectionsFaq from "@/app/construction-connections/_components/connections-faq";
import ConnectionsPrepare from "@/app/construction-connections/_components/connections-prepare";
import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, Section, twoColumns } from "@/app/_components/ui";
import { formatEventDateTime } from "@/lib/event-timezone";
import { api } from "@/trpc/server";

export const metadata: Metadata = { title: "Construction Connections" };

export default async function ConstructionConnections() {
  const info = await api.cc.publicLanding();

  const showCards = info.showStudentCard || info.showEmployerCard;

  return (
    <>
      <PageHero title="Construction Connections" />

      <Section>
        <Card>
          <H2>{info.eventName}</H2>
          {info.eventStartsAt && (
            <p className="text-steel">
              Event: <strong>{formatEventDateTime(info.eventStartsAt)}</strong>
              {info.eventEndsAt
                ? ` – ${formatEventDateTime(info.eventEndsAt)}`
                : null}
            </p>
          )}
          <p className="mt-2 text-sm text-steel">
            Student registration:{" "}
            <strong>{info.studentOpen ? "Open" : "Closed"}</strong>
            {" · "}
            Window: {info.studentRegistrationWindowLabel}
          </p>
          <p className="mt-1 text-sm text-steel">
            Employer registration:{" "}
            <strong>{info.employerOpen ? "Open" : "Closed"}</strong>
            {" · "}
            Window: {info.employerRegistrationWindowLabel}
          </p>
          {info.bothRegistrationOpen && (
            <p className="mt-3 text-sm text-csa-red">
              Both student and employer registration are open at once. Close one
              in the admin dashboard so only one sign-up path is shown.
            </p>
          )}
          {!showCards && !info.bothRegistrationOpen && (
            <p className="mt-3 text-sm text-steel-dark">
              Online registration is closed. Check the windows above or contact
              CSA for help.
            </p>
          )}
          <p className="mt-4 text-sm text-steel">
            <a href="#prepare" className="text-csa-red-dark underline">
              Preparation tips
            </a>
            {" · "}
            <a href="#faq" className="text-csa-red-dark underline">
              FAQ
            </a>
          </p>
        </Card>
      </Section>

      {showCards && (
        <Section
          className={
            info.showStudentCard && info.showEmployerCard
              ? twoColumns
              : "max-w-xl"
          }
        >
          {info.showStudentCard && (
            <Card>
              <H2>I’m a student</H2>
              <p className="mb-4">
                Create an account, upload your resume, and book up to seven
                interview times with employers.
              </p>
              <Button href="/construction-connections/student/signup">
                Create account
              </Button>
              <Button
                href="/construction-connections/student/login"
                variant="ghost"
              >
                Log in
              </Button>
            </Card>
          )}
          {info.showEmployerCard && (
            <Card>
              <H2>I’m an employer</H2>
              <p className="mb-4">
                Create an account with your email, enter your company details,
                then continue to your Construction Connections dashboard.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button href="/construction-connections/employer/signup">
                  Create account
                </Button>
                <Button
                  href="/construction-connections/employer/login"
                  variant="ghost"
                >
                  Log in
                </Button>
              </div>
            </Card>
          )}
        </Section>
      )}

      <Section mist>
        <ConnectionsPrepare />
      </Section>

      <Section>
        <ConnectionsFaq />
      </Section>
    </>
  );
}