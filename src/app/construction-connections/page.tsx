import type { Metadata } from "next";
import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, Section, textLink, twoColumns } from "@/app/_components/ui";
import { site } from "@/app/_data/site";

export const metadata: Metadata = { title: "Construction Connections" };

export default function ConstructionConnections() {
  return (
    <>
      <PageHero title="Construction Connections" />

      <Section className={twoColumns}>
        <Card>
          <H2>I’m a student</H2>
          <p className="mb-4">Students taking part in Construction Connections sign in on the login page.</p>
          <Button href={site.connectionsLoginUrl}>Student login</Button>
        </Card>
        <Card>
          <H2>I’m an employer</H2>
          <p className="mb-4">
            Create an account with your email, enter your company details, then
            continue to your Construction Connections dashboard.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/construction-connections/employer/signup">Create account</Button>
            <Button href="/construction-connections/employer/login" variant="ghost">
              Log in
            </Button>
          </div>
        </Card>
      </Section>
    </>
  );
}
