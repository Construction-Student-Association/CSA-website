import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { labelForSeekingMajor } from "@/data/employer-options";
import {
  formatCompanyScheduleName,
  normalizeTableCount,
} from "@/server/api/company-tables";
import {
  buildSlotDefinitionsForEvent,
  ensureCompanySlotsForEvent,
  getOrCreateEvent,
  mapCompanySlotsToTemplate,
} from "@/server/api/event";
import { countEmployerRepresentatives } from "@/lib/employer-representatives";
import { resumeListWhere } from "@/server/api/resume-access";
import {
  HOLD_MINUTES,
  eventTierConfig,
  formatUsd,
} from "@/server/api/sponsorship";
import { isPaidEmployerSponsorship } from "@/server/api/employer-payment";
import { tablesRemaining, tablesUsed } from "@/server/api/table-inventory";
import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import { square, squareLocationId } from "@/server/square";
import type { HoldStatus, PrismaClient } from "../../../../generated/prisma";

async function expireStaleHolds(db: PrismaClient, eventId: string) {
  await db.sponsorshipHold.updateMany({
    where: {
      eventId,
      status: "HOLD",
      expiresAt: { lt: new Date() },
    },
    data: { status: "EXPIRED" },
  });
}

async function requireEmployerProfile(db: PrismaClient, userId: string) {
  const employer = await db.employerProfile.findUnique({
    where: { userId },
    include: { company: true },
  });
  if (!employer) {
    throw new TRPCError({
      code: "PRECONDITION_FAILED",
      message: "Complete employer registration first.",
    });
  }
  return employer;
}

export const sponsorshipRouter = createTRPCRouter({
  getDashboard: protectedProcedure.query(async ({ ctx }) => {
    const employer = await requireEmployerProfile(ctx.db, ctx.session.user.id);
    const event = await getOrCreateEvent(ctx.db);
    await expireStaleHolds(ctx.db, event.id);

    const [used, hold, sponsorshipRecord] = await Promise.all([
      tablesUsed(ctx.db, event.id),
      ctx.db.sponsorshipHold.findFirst({
        where: {
          eventId: event.id,
          companyId: employer.companyId,
          status: "HOLD",
        },
        orderBy: { expiresAt: "desc" },
      }),
      ctx.db.sponsorship.findUnique({
        where: {
          eventId_companyId: {
            eventId: event.id,
            companyId: employer.companyId,
          },
        },
      }),
    ]);

    const sponsorship = isPaidEmployerSponsorship(sponsorshipRecord)
      ? sponsorshipRecord
      : null;

    const tierMap = eventTierConfig(event);
    const tiers = (
      Object.keys(tierMap) as Array<keyof typeof tierMap>
    ).map((key) => ({
      tier: key,
      ...tierMap[key],
      priceLabel: formatUsd(tierMap[key].priceCents),
    }));

    return {
      employer,
      event: {
        id: event.id,
        name: event.name,
        totalTables: event.totalTables,
        tablesRemaining: Math.max(0, event.totalTables - used),
      },
      hold,
      sponsorship,
      tiers,
      holdMinutes: HOLD_MINUTES,
    };
  }),

  selectTier: protectedProcedure
    .input(
      z.object({
        tier: z.enum(["SILVER", "GOLD", "PLATINUM"]),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const employer = await requireEmployerProfile(ctx.db, ctx.session.user.id);
      const event = await getOrCreateEvent(ctx.db);
      await expireStaleHolds(ctx.db, event.id);

      const existingPaid = await ctx.db.sponsorship.findUnique({
        where: {
          eventId_companyId: {
            eventId: event.id,
            companyId: employer.companyId,
          },
        },
      });
      if (existingPaid && isPaidEmployerSponsorship(existingPaid)) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Your company is already registered for this event.",
        });
      }

      const activeHold = await ctx.db.sponsorshipHold.findFirst({
        where: {
          eventId: event.id,
          companyId: employer.companyId,
          status: "HOLD",
        },
      });
      if (activeHold) {
        throw new TRPCError({
          code: "CONFLICT",
          message:
            "You already have an active table hold. Pay or cancel it first.",
        });
      }

      const tierMap = eventTierConfig(event);
      const config = tierMap[input.tier];
      const remaining = await tablesRemaining(ctx.db, event);
      if (config.tables > remaining) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: `Not enough tables left (need ${config.tables}, ${remaining} remaining).`,
        });
      }

      if (config.tables >= 2) {
        const repCount = countEmployerRepresentatives(employer);
        if (repCount < 2) {
          throw new TRPCError({
            code: "PRECONDITION_FAILED",
            message:
              "Platinum (2 tables) requires at least 2 representatives on your company profile.",
          });
        }
      }

      const expiresAt = new Date(Date.now() + HOLD_MINUTES * 60_000);

      return ctx.db.sponsorshipHold.create({
        data: {
          eventId: event.id,
          companyId: employer.companyId,
          tier: input.tier,
          tables: config.tables,
          expiresAt,
          status: "HOLD" satisfies HoldStatus,
        },
      });
    }),

  cancelHold: protectedProcedure.mutation(async ({ ctx }) => {
    const employer = await requireEmployerProfile(ctx.db, ctx.session.user.id);
    const event = await getOrCreateEvent(ctx.db);

    const hold = await ctx.db.sponsorshipHold.findFirst({
      where: {
        eventId: event.id,
        companyId: employer.companyId,
        status: "HOLD",
      },
    });
    if (!hold) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "No active hold to cancel.",
      });
    }

    return ctx.db.sponsorshipHold.update({
      where: { id: hold.id },
      data: { status: "EXPIRED" },
    });
  }),

  createPayment: protectedProcedure
    .input(
      z.object({
        sourceId: z.string().min(1),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const employer = await requireEmployerProfile(ctx.db, ctx.session.user.id);
      const event = await getOrCreateEvent(ctx.db);
      await expireStaleHolds(ctx.db, event.id);

      const hold = await ctx.db.sponsorshipHold.findFirst({
        where: {
          eventId: event.id,
          companyId: employer.companyId,
          status: "HOLD",
        },
      });

      if (!hold) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message:
            "No active table hold. Go back and select a sponsorship level.",
        });
      }

      if (hold.expiresAt.getTime() <= Date.now()) {
        await ctx.db.sponsorshipHold.update({
          where: { id: hold.id },
          data: { status: "EXPIRED" },
        });
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Your hold expired. Select a sponsorship level again.",
        });
      }

      const existingPaid = await ctx.db.sponsorship.findUnique({
        where: {
          eventId_companyId: {
            eventId: event.id,
            companyId: employer.companyId,
          },
        },
      });
      if (existingPaid && isPaidEmployerSponsorship(existingPaid)) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Already paid for this event.",
        });
      }

      const amountCents = eventTierConfig(event)[hold.tier].priceCents;

      let paymentId: string;
      try {
        const buyerEmail = [employer.contactEmail, ctx.session.user.email]
          .map((value) => value?.trim().toLowerCase())
          .find((value) => value !== undefined && value.length > 0);

        const payment = await square.payments.create({
          sourceId: input.sourceId,
          idempotencyKey: hold.id,
          amountMoney: {
            amount: BigInt(amountCents),
            currency: "USD",
          },
          locationId: squareLocationId,
          referenceId: hold.id,
          note: `${hold.tier} sponsorship — ${event.name}`,
          buyerEmailAddress: buyerEmail,
        });

        paymentId = payment.payment?.id ?? "";
        if (!paymentId) {
          throw new Error("Square returned no payment id");
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Square payment failed";
        throw new TRPCError({
          code: "BAD_REQUEST",
          message,
        });
      }

      const sponsorship = await ctx.db.$transaction(async (tx) => {
        await tx.sponsorshipHold.update({
          where: { id: hold.id },
          data: { status: "CONVERTED" },
        });

        return tx.sponsorship.create({
          data: {
            eventId: event.id,
            companyId: employer.companyId,
            tier: hold.tier,
            tables: hold.tables,
            squarePaymentId: paymentId,
            paidAt: new Date(),
          },
        });
      });

      await ensureCompanySlotsForEvent(
        ctx.db,
        event.id,
        [employer.companyId],
        event,
      );

      return {
        sponsorship,
        amountLabel: formatUsd(amountCents),
      };
    }),

    listResumes: protectedProcedure.query(async ({ ctx }) => {
    const employer = await ctx.db.employerProfile.findUnique({
      where: { userId: ctx.session.user.id },
      include: { company: true },
    });
    if (!employer) {
      return { tier: null, tableCount: 1, resumes: [] };
    }

    const event = await getOrCreateEvent(ctx.db);
    const sponsorship = await ctx.db.sponsorship.findUnique({
      where: {
        eventId_companyId: {
          eventId: event.id,
          companyId: employer.companyId,
        },
      },
    });
    if (
      !sponsorship ||
      !isPaidEmployerSponsorship(sponsorship) ||
      employer.company.approvalStatus !== "APPROVED"
    ) {
      return {
        tier: sponsorship?.tier ?? null,
        tableCount: sponsorship ? normalizeTableCount(sponsorship.tables) : 1,
        resumes: [],
      };
    }

    const rows = await ctx.db.studentRegistration.findMany({
      where: resumeListWhere(
        event.id,
        employer.companyId,
        sponsorship.tier,
      ),
      include: {
        student: true,
        bookings: {
          where: {
            slot: { companyId: employer.companyId },
          },
          include: { slot: true },
          orderBy: { slot: { startsAt: "asc" } },
        },
      },
      orderBy: { createdAt: "asc" },
    });

    const tableCount = normalizeTableCount(sponsorship.tables);

    const resumes = rows.map((r) => ({
      id: r.id,
      fullName: r.student.fullName,
      major: labelForSeekingMajor(r.student.major),
      gradYear: r.student.gradYear,
      timeSlotLabel: r.bookings
        .map((b) =>
          tableCount > 1
            ? `Table ${b.slot.tableNumber} · ${b.slot.label}`
            : b.slot.label,
        )
        .join(", "),
      tableNumbers: [
        ...new Set(r.bookings.map((b) => b.slot.tableNumber)),
      ].sort(),
      resumeFileName: r.resumeFileName,
    }));

    return {
      tier: sponsorship.tier,
      tableCount,
      resumes,
    };
  }),

  /** Employer-facing interview grid: timeslots with booked student names per table. */
  getInterviewSchedule: protectedProcedure.query(async ({ ctx }) => {
    const employer = await requireEmployerProfile(ctx.db, ctx.session.user.id);
    const event = await getOrCreateEvent(ctx.db);
    const sponsorship = await ctx.db.sponsorship.findUnique({
      where: {
        eventId_companyId: {
          eventId: event.id,
          companyId: employer.companyId,
        },
      },
    });
    if (
      !sponsorship ||
      !isPaidEmployerSponsorship(sponsorship) ||
      employer.company.approvalStatus !== "APPROVED"
    ) {
      return { tableCount: 1, tables: [] as const };
    }

    const tableCount = normalizeTableCount(sponsorship.tables);
    const template = buildSlotDefinitionsForEvent(event);
    const slots = await ctx.db.companyTimeSlot.findMany({
      where: {
        eventId: event.id,
        companyId: employer.companyId,
      },
      orderBy: { startsAt: "asc" },
      include: {
        booking: {
          include: {
            registration: {
              include: { student: { select: { fullName: true } } },
            },
          },
        },
      },
    });

    const tables = Array.from({ length: tableCount }, (_, i) => {
      const tableNumber = i + 1;
      const mapped = mapCompanySlotsToTemplate(
        template,
        slots,
        undefined,
        tableNumber,
      );
      return {
        tableNumber,
        name: formatCompanyScheduleName(
          employer.company.name,
          tableNumber,
          tableCount,
        ),
        slots: mapped.map((s) => ({
          id: s.id,
          label: s.label,
          isBreak: s.slotKind === "BREAK",
          studentName: s.booking?.registration.student.fullName ?? null,
        })),
      };
    });

    return { tableCount, tables };
  }),
});