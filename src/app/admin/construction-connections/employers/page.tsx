"use client";

import AdminGuard from "@/app/admin/_components/admin-guard";
import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, Section } from "@/app/_components/ui";

export default function AdminCcEmployersPage() {
  return (
    <AdminGuard>
      <PageHero title="Construction Connections — Employers" />
      <Section className="max-w-3xl">
        <Card>
          <H2>Employer admin</H2>
          <p className="mt-2 text-steel">
            Sponsorship tiers, company roster, and employer registration controls
            will be added in the next phase.
          </p>
          <div className="mt-4">
            <Button href="/admin?tab=construction-connections" variant="ghost">
              Back to admin
            </Button>
          </div>
        </Card>
      </Section>
    </AdminGuard>
  );
}