import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, Section } from "@/app/_components/ui";

export default function EmployerPayPage() {
  return (
    <>
      <PageHero title="Payment" />
      <Section>
        <Card>
          <H2>Square checkout coming soon</H2>
          <p className="mb-4">
            Your table hold is active. Payment with Square will be wired here next.
            Prices and table counts can be changed later from an admin dashboard.
          </p>
          <Button href="/construction-connections/employer/dashboard" variant="ghost">
            Back to dashboard
          </Button>
        </Card>
      </Section>
    </>
  );
}