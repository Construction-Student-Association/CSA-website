import Button from "@/app/_components/button";
import { Card, H2, Section } from "@/app/_components/ui";

type Props = {
  eventName: string;
  nextEventDateLabel: string | null;
  registrationWindowLabel?: string;
};

export default function StudentPortalOffseason({
  eventName,
  nextEventDateLabel,
}: Props) {
  return (
    <Section>
      <Card className="max-w-2xl">
        <H2>See you next year</H2>
        <p className="text-steel">
          Thanks for being part of <strong>{eventName}</strong>. Construction
          Connections happens once per semester — we expect the next cycle around{" "}
          {nextEventDateLabel ? (
            <strong>{nextEventDateLabel}</strong>
          ) : (
            "this time next year"
          )}
          .
        </p>
        <p className="mt-4 text-steel">
          Watch your email and follow CSA for announcements when student
          registration opens again. Log in during the registration window to
          upload your resume and book interviews with employers.
        </p>
        <Button href="/construction-connections" className="mt-6">
          Back to Construction Connections
        </Button>
      </Card>
    </Section>
  );
}