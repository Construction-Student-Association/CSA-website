import type { Metadata } from "next";
import Button from "@/app/_components/button";
import OfficerCards from "@/app/_components/officer-cards";
import PageHero from "@/app/_components/page-hero";
import { H2, Section, textLink } from "@/app/_components/ui";
import { committeeChairs, officers } from "@/app/_data/officers";
import { site } from "@/app/_data/site";

export const metadata: Metadata = { title: "Committees" };

export default function Committees() {
  return (
    <>
      <PageHero
        title="Committees"
        subtitle="Meet the people who lead CSA and its committees this year"
      />

      <Section>
        <p className="text-muted-light mb-8 max-w-[46rem]">
          Each role is listed below. Use View members on a card to see who holds
          it, their email, and their LinkedIn. Some students hold more than one
          role.
        </p>
        <H2>Officers</H2>
        <OfficerCards roles={officers} />
      </Section>

      <Section mist>
        <H2>Committee chairs</H2>
        <p className="text-muted-light mb-8 max-w-[46rem]">
          Committee chairs lead CSA’s events, competitions, and outreach this
          year.
        </p>
        <OfficerCards roles={committeeChairs} />
      </Section>

      <Section>
        <H2>Ready to get involved?</H2>
        <p className="mb-6 max-w-[46rem]">
          Come to a general meeting, {site.meetingTimes}, or email{" "}
          <a href={`mailto:${site.email}`} className={textLink}>
            {site.email}
          </a>
          . There are no membership fees.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="/about">Join CSA</Button>
          <Button href={`mailto:${site.email}`} variant="ghost">
            Email CSA
          </Button>
        </div>
      </Section>
    </>
  );
}
