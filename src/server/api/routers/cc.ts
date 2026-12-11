import { getOrCreateEvent } from "@/server/api/event";
import {
  constructionConnectionsLandingCards,
  isEmployerRegistrationOpen,
  isStudentRegistrationOpen,
} from "@/server/api/registration";
import { formatRegistrationWindowLabel } from "@/lib/event-timezone";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

export const ccRouter = createTRPCRouter({
  publicLanding: publicProcedure.query(async ({ ctx }) => {
    const event = await getOrCreateEvent(ctx.db);
    const cards = constructionConnectionsLandingCards(event);
    const studentOpen = isStudentRegistrationOpen(event);
    const employerOpen = isEmployerRegistrationOpen(event);

    return {
      eventName: event.name,
      eventStartsAt: event.startsAt,
      eventEndsAt: event.endsAt,
      studentOpen,
      employerOpen,
      showStudentCard: cards.showStudentCard,
      showEmployerCard: cards.showEmployerCard,
      bothRegistrationOpen: cards.bothOpen,
      studentRegistrationWindowLabel: formatRegistrationWindowLabel(
        event.studentRegistrationOpensAt,
        event.studentRegistrationClosesAt,
      ),
      employerRegistrationWindowLabel: formatRegistrationWindowLabel(
        event.employerRegistrationOpensAt,
        event.employerRegistrationClosesAt,
      ),
      // Legacy alias
      registrationOpen: studentOpen,
      registrationWindowLabel: formatRegistrationWindowLabel(
        event.studentRegistrationOpensAt,
        event.studentRegistrationClosesAt,
      ),
    };
  }),
});