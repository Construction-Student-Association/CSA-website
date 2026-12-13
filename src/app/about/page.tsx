import type { Metadata } from "next";
import MailForm from "@/app/_components/mail-form";
import PageHero from "@/app/_components/page-hero";
import {
  Checklist,
  H2,
  H3,
  LinkCard,
  Section,
  cardGrid,
  textLink,
  twoColumns,
} from "@/app/_components/ui";
import { site } from "@/app/_data/site";

export const metadata: Metadata = { title: "About CSA" };

export default function About() {
  return (
    <>
      <PageHero
        title="About CSA"
        subtitle="Learn more about UC’s Construction Student Association"
      />

      <Section>
        <div className="max-w-[46rem] [&>p]:mb-4">
          <H2>Who we are</H2>
          <p>
            The Construction Student Association (CSA) is a student group at the
            University of Cincinnati for people interested in the construction
            industry. Its purpose is to teach students about the field and the
            opportunities it offers.
          </p>
          <p>
            Professor George Suckarieh brought CSA to UC in 1991. He saw a gap
            between the curriculum and the co-op programs and wanted to help
            students learn where the industry was headed.
          </p>
          <p>
            CSA is an umbrella organization covering many parts of the industry,
            with support from several national organizations. Students get
            involved through competitions, community service and other
            activities.
          </p>
          <p>
            General body meetings are held every 2–3 weeks in Braunstein 301
            from 6–7 PM, and any student who wants to learn more about the
            industry is welcome.
          </p>
        </div>
      </Section>

      <Section mist className={twoColumns}>
        <div>
          <H2>How to become a member</H2>
          <Checklist
            items={[
              "Any student may join CSA, and there are no membership fees.",
              "Students in a construction-related major are especially encouraged to join.",
              "Officer and executive elections are held in early spring for the following fall. Candidates submit an application explaining why they should be elected.",
              "Elected officers and executives meet monthly to review progress, concerns and the organization as a whole.",
            ]}
          />
          <H3>Majors associated with CSA</H3>
          <Checklist
            items={[
              "Construction Management",
              "Civil Engineering",
              "Architectural Engineering",
            ]}
          />
        </div>
        <MailForm
          title="Want to become a member?"
          subject="CSA membership"
          submitLabel="Join CSA"
          fields={[
            { name: "name", label: "Name", autoComplete: "name" },
            {
              name: "email",
              label: "UC Email",
              type: "email",
              autoComplete: "email",
            },
            { name: "major", label: "Major" },
          ]}
        />
      </Section>

      <Section>
        <H2>Get involved</H2>
        <div className={cardGrid}>
          <LinkCard href="/committees">
            <H3>Committees</H3>
            <p>
              See each officer and committee role and who holds it this year.
            </p>
          </LinkCard>
          <LinkCard href="/construction-connections">
            <H3>Construction Connections</H3>
          </LinkCard>
        </div>
        <p className="text-muted-light mt-4 mb-4">
          Office: {site.office.join(", ")} · Meetings: {site.meetingTimes} ·{" "}
          <a href={`mailto:${site.email}`} className={textLink}>
            {site.email}
          </a>
        </p>
      </Section>
    </>
  );
}
