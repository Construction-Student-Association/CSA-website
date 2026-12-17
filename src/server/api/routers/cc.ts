import { companyLogoUrl } from "@/lib/company-website";
import { getOrCreateEvent } from "@/server/api/event";
import {
  constructionConnectionsLandingCards,
  isEmployerSignupOpen,
  isStudentRegistrationOpen,
} from "@/server/api/registration";
import {
  formatRegistrationOpenDescription,
  formatRegistrationWindowLabel,
} from "@/lib/event-timezone";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";

const TIER_ORDER = ["PLATINUM", "GOLD", "SILVER"] as const;

export const ccRouter = createTRPCRouter({
  publicSponsors: publicProcedure.query(async ({ ctx }) => {
    const event = await getOrCreateEvent(ctx.db);

    const sponsorships = await ctx.db.sponsorship.findMany({
      where: {
        eventId: event.id,
        paidAt: { not: null },
        company: {
          approvalStatus: "APPROVED",
          logoObjectKey: { not: null },
          description: { not: null },
          website: { not: null },
        },
      },
      include: {
        company: {
          select: {
            id: true,
            name: true,
            website: true,
            description: true,
            logoObjectKey: true,
          },
        },
      },
      orderBy: [{ company: { name: "asc" } }],
    });

    const byTier = TIER_ORDER.map((tier) => ({
      tier,
      title:
        tier === "PLATINUM"
          ? "Platinum Sponsors"
          : tier === "GOLD"
            ? "Gold Sponsors"
            : "Silver Sponsors",
      sponsors: sponsorships
        .filter((s) => s.tier === tier)
        .map((s) => ({
          id: s.company.id,
          name: s.company.name,
          website: s.company.website!,
          description: s.company.description!,
          logoUrl: companyLogoUrl(s.company.id),
        })),
    })).filter((group) => group.sponsors.length > 0);

    return {
      eventName: event.name,
      tiers: byTier,
    };
  }),

  publicLanding: publicProcedure.query(async ({ ctx }) => {
    const event = await getOrCreateEvent(ctx.db);
    const employerOpen = await isEmployerSignupOpen(ctx.db, event);
    const cards = constructionConnectionsLandingCards(event, employerOpen);
    const studentOpen = isStudentRegistrationOpen(event);

    return {
      eventName: event.name,
      eventStartsAt: event.startsAt,
      eventEndsAt: event.endsAt,
      studentOpen,
      employerOpen,
      showStudentCard: cards.showStudentCard,
      showEmployerCard: cards.showEmployerCard,
      studentSignupOpen: cards.studentSignupOpen,
      employerSignupOpen: cards.employerSignupOpen,
      bothRegistrationOpen: cards.bothOpen,
      studentRegistrationWindowLabel: formatRegistrationWindowLabel(
        event.studentRegistrationOpensAt,
        event.studentRegistrationClosesAt,
      ),
      employerRegistrationWindowLabel: formatRegistrationWindowLabel(
        event.employerRegistrationOpensAt,
        event.employerRegistrationClosesAt,
      ),
      studentRegistrationDescription: formatRegistrationOpenDescription(
        event.studentRegistrationOpensAt,
        event.studentRegistrationClosesAt,
      ),
      employerRegistrationDescription: formatRegistrationOpenDescription(
        event.employerRegistrationOpensAt,
        event.employerRegistrationClosesAt,
      ),
      studentRegistrationOpensAt: event.studentRegistrationOpensAt,
      studentRegistrationClosesAt: event.studentRegistrationClosesAt,
      employerRegistrationOpensAt: event.employerRegistrationOpensAt,
      employerRegistrationClosesAt: event.employerRegistrationClosesAt,
      // Legacy alias
      registrationOpen: studentOpen,
      registrationWindowLabel: formatRegistrationWindowLabel(
        event.studentRegistrationOpensAt,
        event.studentRegistrationClosesAt,
      ),
    };
  }),
});