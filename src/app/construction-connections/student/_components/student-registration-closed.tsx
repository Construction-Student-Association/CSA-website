import Button from "@/app/_components/button";
import { Card, H2, Section } from "@/app/_components/ui";

export default function StudentRegistrationClosed() {
  return (
    <Section>
      <Card className="max-w-2xl">
        <H2>Registration is closed</H2>
        <p className="text-steel">
          Student registration for this Construction Connections event has ended.
          You can still log in next time registration opens to create your
          profile and book employer interviews.
        </p>
        <Button href="/construction-connections" className="mt-6">
          Back to Construction Connections
        </Button>
      </Card>
    </Section>
  );
}