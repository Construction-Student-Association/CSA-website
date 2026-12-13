"use client";

import Button from "@/app/_components/button";
import { Card, H2, H3, Section } from "@/app/_components/ui";
import { formatEventDateTime } from "@/lib/event-timezone";

import {
  LockedInterviewCard,
  type ScheduleBooking,
} from "@/app/construction-connections/student/_components/student-schedule-cards";

type Props = {
  eventName: string;
  eventStartsAt: Date | null;
  bookings: ScheduleBooking[];
  onEditProfile: () => void;
};

export default function StudentScheduleLocked({
  eventName,
  eventStartsAt,
  bookings,
  onEditProfile,
}: Props) {
  return (
    <Section className="flex max-w-6xl flex-col gap-5">
      <Card>
        <H2>Your Construction Connections schedule</H2>
        <p className="text-steel">
          Student registration is closed. Your interview times are locked in
          for <strong>{eventName}</strong>
          {eventStartsAt ? (
            <>
              {" "}
              on <strong>{formatEventDateTime(eventStartsAt)}</strong>
            </>
          ) : null}
          . Show up a few minutes early and bring copies of your resume.
        </p>
        <div className="mt-4">
          <Button type="button" variant="ghost" size="sm" onClick={onEditProfile}>
            Edit your information
          </Button>
        </div>
      </Card>

      {bookings.length === 0 ? (
        <Card>
          <p className="text-steel">
            You have not booked any interview times yet. Registration is closed,
            so new bookings are not available.
          </p>
        </Card>
      ) : (
        <Card>
          <H3>
            {bookings.length} interview{bookings.length === 1 ? "" : "s"}
          </H3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bookings.map((b) => (
              <LockedInterviewCard key={b.id} booking={b} />
            ))}
          </div>
        </Card>
      )}
    </Section>
  );
}