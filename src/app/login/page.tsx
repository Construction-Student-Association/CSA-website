import type { Metadata } from "next";

import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, H3, Section } from "@/app/_components/ui";

export const metadata: Metadata = {
  title: "Login",
};

export default function LoginPage() {
  return (
    <>
      <PageHero title="Login" subtitle="Choose how you sign in" />
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          <Card className="flex flex-col">
            <H2>I’m a student</H2>
            <p className="mt-1 flex-1 text-steel">
              Sign in to manage your Construction Connections schedule and
              profile.
            </p>
            <div className="mt-6">
              <Button href="/construction-connections/student/login">
                Student login
              </Button>
            </div>
          </Card>

          <Card className="flex flex-col">
            <H2>I’m an employer</H2>
            <p className="mt-1 flex-1 text-steel">
              Sign in to manage sponsorship, tables, and student resumes.
            </p>
            <div className="mt-6">
              <Button href="/construction-connections/employer/login">
                Employer login
              </Button>
            </div>
          </Card>
        </div>

        <div className="mt-5 flex justify-center">
          <Card className="w-full max-w-md border-line bg-mist/30 text-center">
            <H3>Officer login</H3>
            <p className="mt-1 text-sm text-steel">
              CSA executive access for event administration.
            </p>
            <div className="mt-4 flex justify-center">
              <Button href="/admin/login" size="sm" variant="ghost">
                Officer login
              </Button>
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}
