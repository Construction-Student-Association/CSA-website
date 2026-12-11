import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { HOLD_MINUTES, TIER_CONFIG, formatUsd } from "@/server/api/sponsorship";
import { getOrCreateEvent } from "@/server/api/event";
import { resumeListWhere } from "@/server/api/resume-access";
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

async function tablesUsed(db: PrismaClient, eventId: string) {
  const [holds, paid] = await Promise.all([
    db.sponsorshipHold.findMany({
      where: { eventId, status: "HOLD" },
      select: { tables: true },
    }),
    db.sponsorship.findMany({
      where: { eventId },
      select: { tables: true },
    }),
  ]);

  return (
    holds.reduce((sum, h) => sum + h.tables, 0) +
    paid.reduce((sum, s) => sum + s.tables, 0)
  );
}

async function requireEmployer(db: PrismaClient, userId: string) {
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
    const employer = await requireEmployer(ctx.db, ctx.session.user.id);
    const event = await getOrCreateEvent(ctx.db);
    await expireStaleHolds(ctx.db, event.id);

    const [used, hold, sponsorship] = await Promise.all([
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

    const tiers = (
      Object.keys(TIER_CONFIG) as Array<keyof typeof TIER_CONFIG>
    ).map((key) => ({
      tier: key,
      ...TIER_CONFIG[key],
      priceLabel: formatUsd(TIER_CONFIG[key].priceCents),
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
      const employer = await requireEmployer(ctx.db, ctx.session.user.id);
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
      if (existingPaid) {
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

      const config = TIER_CONFIG[input.tier];
      const used = await tablesUsed(ctx.db, event.id);
      const remaining = event.totalTables - used;
      if (config.tables > remaining) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: `Not enough tables left (need ${config.tables}, ${remaining} remaining).`,
        });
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
    const employer = await requireEmployer(ctx.db, ctx.session.user.id);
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
      const employer = await requireEmployer(ctx.db, ctx.session.user.id);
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
      if (existingPaid) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Already paid for this event.",
        });
      }

      const amountCents = TIER_CONFIG[hold.tier].priceCents;

      let paymentId: string;
      try {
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

      return {
        sponsorship,
        amountLabel: formatUsd(amountCents),
      };
    }),

    listResumes: protectedProcedure.query(async ({ ctx }) => {
    const employer = await ctx.db.employerProfile.findUnique({
      where: { userId: ctx.session.user.id },
    });
    if (!employer) {
      return { tier: null, resumes: [] };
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
    if (!sponsorship) {
      return { tier: null, resumes: [] };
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

    return {
      tier: sponsorship.tier,
      resumes: rows.map((r) => ({
        id: r.id,
        fullName: r.student.fullName,
        major: r.student.major,
        gradYear: r.student.gradYear,
        timeSlotLabel: r.bookings.map((b) => b.slot.label).join(", "),
        resumeFileName: r.resumeFileName,
      })),
    };
  }),
});