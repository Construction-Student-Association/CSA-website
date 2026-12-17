import bcrypt from "bcryptjs";
import { TRPCError } from "@trpc/server";
import { z } from "zod";

import {
  buildSlotDefinitionsForEvent,
  easternMinutesFromUtc,
  ensureCompanySlotsForEvent,
  getOrCreateEvent,
  mapCompanySlotsToTemplate,
} from "@/server/api/event";
import {
  extendCompanySlotsToMatchTemplate,
  planSlotTemplateSync,
} from "@/server/api/slot-regen";
import { MAX_STUDENT_SLOT_BOOKINGS } from "@/server/api/event";
import { normalizeSeekingMajor, SEEKING_MAJORS } from "@/data/employer-options";
import { fetchAdminScheduleUnits } from "@/server/api/admin-schedule-board";
import {
  encodeScheduleUnitId,
  formatCompanyScheduleName,
  getCompanyTableCountsForEvent,
  normalizeTableCount,
} from "@/server/api/company-tables";
import type { PrismaDbClient } from "@/server/api/event";
import { scheduleCompanyWhere } from "@/server/api/employer-companies";
import { isPaidEmployerSponsorship } from "@/server/api/employer-payment";
import { removeEmployerCompany } from "@/server/api/employer-removal";
import { eventTierConfig } from "@/server/api/sponsorship";
import { removeStudentAccount } from "@/server/api/student-removal";
import {
  isEmployerRegistrationScheduledOpen,
  isEmployerSignupOpen,
  isStudentRegistrationOpen,
  isStudentRegistrationScheduledOpen,
} from "@/server/api/registration";
import { tablesRemaining, tablesUsed } from "@/server/api/table-inventory";

async function trimCompanyTablesAboveCount(
  db: PrismaDbClient,
  eventId: string,
  companyId: string,
  maxTableNumber: number,
) {
  const excess = await db.companyTimeSlot.findMany({
    where: {
      eventId,
      companyId,
      tableNumber: { gt: maxTableNumber },
    },
    include: { booking: { select: { id: true } } },
  });
  const booked = excess.find((s) => s.booking);
  if (booked) {
    throw new TRPCError({
      code: "PRECONDITION_FAILED",
      message: `Cannot reduce tables: table ${booked.tableNumber} still has a student booked. Clear that slot first.`,
    });
  }
  if (excess.length > 0) {
    await db.companyTimeSlot.deleteMany({
      where: {
        eventId,
        companyId,
        tableNumber: { gt: maxTableNumber },
      },
    });
  }
}
import { formatRegistrationWindowLabel } from "@/lib/event-timezone";
import { adminProcedure, createTRPCRouter } from "@/server/api/trpc";

const registrationModeSchema = z.enum(["AUTO", "FORCE_OPEN", "FORCE_CLOSED"]);

export const adminRouter = createTRPCRouter({
  getEventSettings: adminProcedure.query(async ({ ctx }) => {
    const event = await getOrCreateEvent(ctx.db);
    const [used, remaining, employerSignupOpen] = await Promise.all([
      tablesUsed(ctx.db, event.id),
      tablesRemaining(ctx.db, event),
      isEmployerSignupOpen(ctx.db, event),
    ]);
    return {
      id: event.id,
      name: event.name,
      startsAt: event.startsAt,
      endsAt: event.endsAt,
      totalTables: event.totalTables,
      tablesUsed: used,
      tablesRemaining: remaining,
      studentRegistrationOpensAt: event.studentRegistrationOpensAt,
      studentRegistrationClosesAt: event.studentRegistrationClosesAt,
      studentRegistrationMode: event.studentRegistrationMode,
      registrationOpen: isStudentRegistrationOpen(event),
      studentRegistrationScheduledOpen: isStudentRegistrationScheduledOpen(event),
      registrationManual:
        event.studentRegistrationMode === "FORCE_OPEN"
          ? ("open" as const)
          : event.studentRegistrationMode === "FORCE_CLOSED"
            ? ("closed" as const)
            : ("schedule" as const),
      registrationWindowLabel: formatRegistrationWindowLabel(
        event.studentRegistrationOpensAt,
        event.studentRegistrationClosesAt,
      ),
      employerRegistrationOpensAt: event.employerRegistrationOpensAt,
      employerRegistrationClosesAt: event.employerRegistrationClosesAt,
      employerRegistrationMode: event.employerRegistrationMode,
      employerRegistrationOpen: employerSignupOpen,
      employerRegistrationScheduledOpen:
        isEmployerRegistrationScheduledOpen(event),
      employerRegistrationManual:
        event.employerRegistrationMode === "FORCE_OPEN"
          ? ("open" as const)
          : event.employerRegistrationMode === "FORCE_CLOSED"
            ? ("closed" as const)
            : ("schedule" as const),
      employerRegistrationWindowLabel: formatRegistrationWindowLabel(
        event.employerRegistrationOpensAt,
        event.employerRegistrationClosesAt,
      ),
      slotWindowStartMinutes: event.slotWindowStartMinutes,
      slotWindowEndMinutes: event.slotWindowEndMinutes,
      slotIntervalMinutes: event.slotIntervalMinutes,
      silverPriceCents: event.silverPriceCents,
      goldPriceCents: event.goldPriceCents,
      platinumPriceCents: event.platinumPriceCents,
      silverTables: event.silverTables,
      goldTables: event.goldTables,
      platinumTables: event.platinumTables,
    };
  }),

  updateEventSettings: adminProcedure
    .input(
      z.object({
        name: z.string().min(1).optional(),
        startsAt: z.coerce.date().nullable().optional(),
        endsAt: z.coerce.date().nullable().optional(),
        studentRegistrationOpensAt: z.coerce.date().nullable().optional(),
        studentRegistrationClosesAt: z.coerce.date().nullable().optional(),
        studentRegistrationMode: registrationModeSchema.optional(),
        employerRegistrationOpensAt: z.coerce.date().nullable().optional(),
        employerRegistrationClosesAt: z.coerce.date().nullable().optional(),
        employerRegistrationMode: registrationModeSchema.optional(),
        slotWindowStartMinutes: z.number().int().min(0).max(24 * 60).optional(),
        slotWindowEndMinutes: z.number().int().min(0).max(24 * 60).optional(),
        slotIntervalMinutes: z.number().int().min(5).max(60).optional(),
        totalTables: z.number().int().min(0).max(500).optional(),
        silverPriceCents: z.number().int().min(0).optional(),
        goldPriceCents: z.number().int().min(0).optional(),
        platinumPriceCents: z.number().int().min(0).optional(),
        silverTables: z.number().int().min(1).max(10).optional(),
        goldTables: z.number().int().min(1).max(10).optional(),
        platinumTables: z.number().int().min(1).max(10).optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const event = await getOrCreateEvent(ctx.db);
      return ctx.db.event.update({
        where: { id: event.id },
        data: input,
      });
    }),

  setStudentRegistrationOpen: adminProcedure
    .input(
      z.object({
        state: z.enum(["open", "closed", "schedule"]),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const event = await getOrCreateEvent(ctx.db);
      const mode =
        input.state === "open"
          ? "FORCE_OPEN"
          : input.state === "closed"
            ? "FORCE_CLOSED"
            : "AUTO";
      await ctx.db.event.update({
        where: { id: event.id },
        data: { studentRegistrationMode: mode },
      });
      return { mode };
    }),

  setEmployerRegistrationOpen: adminProcedure
    .input(
      z.object({
        state: z.enum(["open", "closed", "schedule"]),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const event = await getOrCreateEvent(ctx.db);
      const mode =
        input.state === "open"
          ? "FORCE_OPEN"
          : input.state === "closed"
            ? "FORCE_CLOSED"
            : "AUTO";
      await ctx.db.event.update({
        where: { id: event.id },
        data: { employerRegistrationMode: mode },
      });
      return { mode };
    }),

  applySlotTemplate: adminProcedure
    .input(
      z.object({
        clearStudentBookings: z.boolean().default(true),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const event = await getOrCreateEvent(ctx.db);

      return ctx.db.$transaction(async (tx) => {
        if (input.clearStudentBookings) {
          await tx.studentSlotBooking.deleteMany({
            where: { slot: { eventId: event.id } },
          });
        }

        await tx.companyTimeSlot.deleteMany({
          where: { eventId: event.id },
        });

        const companies = await tx.company.findMany({
          where: { employers: { some: {} } },
          select: { id: true },
        });
        const companyIds = companies.map((c) => c.id);
        const freshEvent = await tx.event.findUniqueOrThrow({
          where: { id: event.id },
        });
        await ensureCompanySlotsForEvent(
          tx,
          event.id,
          companyIds,
          freshEvent,
        );

        return { companyCount: companyIds.length };
      });
    }),

  listRegisteredStudents: adminProcedure.query(async ({ ctx }) => {
    const event = await getOrCreateEvent(ctx.db);
    const profiles = await ctx.db.studentProfile.findMany({
      where: {
        registrations: { some: { eventId: event.id } },
      },
      include: {
        user: { select: { id: true, email: true } },
        registrations: {
          where: { eventId: event.id },
          include: { _count: { select: { bookings: true } } },
        },
      },
      orderBy: { fullName: "asc" },
    });

    const majorLabel = Object.fromEntries(
      SEEKING_MAJORS.map((m) => [m.value, m.label]),
    ) as Record<string, string>;

    return profiles.map((p) => ({
      profileId: p.id,
      userId: p.user.id,
      email: p.user.email,
      fullName: p.fullName,
      major: p.major,
      majorLabel: p.major ? (majorLabel[p.major] ?? p.major) : "—",
      gradYear: p.gradYear,
      registrationId: p.registrations[0]?.id ?? null,
      bookingCount: p.registrations[0]?._count.bookings ?? 0,
      resumeFileName: p.registrations[0]?.resumeFileName ?? null,
      hasResume: Boolean(p.registrations[0]?.resumeObjectKey),
    }));
  }),

  studentDashboardMetrics: adminProcedure.query(async ({ ctx }) => {
    const event = await getOrCreateEvent(ctx.db);
    const majorLabel = Object.fromEntries(
      SEEKING_MAJORS.map((m) => [m.value, m.label]),
    ) as Record<string, string>;

    const profiles = await ctx.db.studentProfile.findMany({
      where: { registrations: { some: { eventId: event.id } } },
      include: {
        registrations: {
          where: { eventId: event.id },
          include: { _count: { select: { bookings: true } } },
        },
      },
    });

    const byMajor = new Map<string, number>();
    let withZeroBookings = 0;
    let atMaxBookings = 0;

    for (const p of profiles) {
      const count = p.registrations[0]?._count.bookings ?? 0;
      if (count === 0) withZeroBookings++;
      if (count >= MAX_STUDENT_SLOT_BOOKINGS) atMaxBookings++;
      const key = normalizeSeekingMajor(p.major);
      byMajor.set(key, (byMajor.get(key) ?? 0) + 1);
    }

    const majorBreakdown = [...byMajor.entries()]
      .map(([value, count]) => ({
        value,
        label: majorLabel[value] ?? (value === "unknown" ? "Unknown" : value),
        count,
      }))
      .sort((a, b) => b.count - a.count);

    const employers = await ctx.db.company.findMany({
      where: { employers: { some: {} } },
      select: { id: true },
    });
    const employerCount = employers.length;
    const companyIds = employers.map((c) => c.id);

    // Read-only fill stats — do not reconcile/mutate slots here (that can race
    // when the admin page also loads boards and blocks).
    const slotTemplate = buildSlotDefinitionsForEvent(event);

    const allSlots =
      companyIds.length === 0
        ? []
        : await ctx.db.companyTimeSlot.findMany({
            where: { eventId: event.id, companyId: { in: companyIds } },
            include: { booking: true },
          });

    const byCompany = new Map<string, typeof allSlots>();
    for (const slot of allSlots) {
      const list = byCompany.get(slot.companyId) ?? [];
      list.push(slot);
      byCompany.set(slot.companyId, list);
    }

    const tableCounts = await getCompanyTableCountsForEvent(
      ctx.db,
      event.id,
      companyIds,
    );

    let bookableSlots = 0;
    let totalBookings = 0;
    for (const companyId of companyIds) {
      const tableCount = tableCounts.get(companyId) ?? 1;
      const companySlots = byCompany.get(companyId) ?? [];
      for (let tableNumber = 1; tableNumber <= tableCount; tableNumber++) {
        const mapped = mapCompanySlotsToTemplate(
          slotTemplate,
          companySlots,
          undefined,
          tableNumber,
        );
        for (const slot of mapped) {
          if (slot.slotKind !== "BOOKABLE") continue;
          bookableSlots += 1;
          if (slot.booking) totalBookings += 1;
        }
      }
    }

    return {
      totalRegistered: profiles.length,
      totalBookings,
      bookableSlots,
      slotFillPercent:
        bookableSlots === 0
          ? 0
          : Math.round((totalBookings / bookableSlots) * 100),
      employersOnBoard: employerCount,
      studentsWithNoBookings: withZeroBookings,
      studentsAtMaxBookings: atMaxBookings,
      majorBreakdown,
    };
  }),

  searchRegisteredStudents: adminProcedure
    .input(z.object({ query: z.string().min(2) }))
    .query(async ({ ctx, input }) => {
      const event = await getOrCreateEvent(ctx.db);
      const q = input.query.trim();
      const majorLabel = Object.fromEntries(
        SEEKING_MAJORS.map((m) => [m.value, m.label]),
      ) as Record<string, string>;

      const profiles = await ctx.db.studentProfile.findMany({
        where: {
          registrations: { some: { eventId: event.id } },
          OR: [
            { fullName: { contains: q, mode: "insensitive" } },
            { user: { email: { contains: q, mode: "insensitive" } } },
          ],
        },
        take: 15,
        include: {
          user: { select: { id: true, email: true } },
          registrations: {
            where: { eventId: event.id },
            include: {
              _count: { select: { bookings: true } },
              bookings: {
                include: {
                  slot: { include: { company: { select: { name: true } } } },
                },
                orderBy: { slot: { startsAt: "asc" } },
              },
            },
          },
        },
      });

      const companyIds = [
        ...new Set(
          profiles.flatMap((p) =>
            (p.registrations[0]?.bookings ?? []).map((b) => b.slot.companyId),
          ),
        ),
      ];
      const tableCounts = await getCompanyTableCountsForEvent(
        ctx.db,
        event.id,
        companyIds,
      );

      return profiles.map((p) => {
        const reg = p.registrations[0];
        return {
          userId: p.user.id,
          registrationId: reg?.id ?? null,
          fullName: p.fullName,
          email: p.user.email,
          majorLabel: p.major ? (majorLabel[p.major] ?? p.major) : "—",
          gradYear: p.gradYear,
          bookingCount: reg?._count.bookings ?? 0,
          hasResume: Boolean(reg?.resumeObjectKey),
          bookings:
            reg?.bookings.map((b) => {
              const tableCount = tableCounts.get(b.slot.companyId) ?? 1;
              return {
                companyName: formatCompanyScheduleName(
                  b.slot.company.name,
                  b.slot.tableNumber,
                  tableCount,
                ),
                timeLabel: b.slot.label,
              };
            }) ?? [],
        };
      });
    }),

  previewSlotRegen: adminProcedure
    .input(
      z.object({
        previousStartMinutes: z.number().int(),
        previousEndMinutes: z.number().int(),
        previousInterval: z.number().int(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const event = await getOrCreateEvent(ctx.db);
      return planSlotTemplateSync(ctx.db, event, {
        slotWindowStartMinutes: input.previousStartMinutes,
        slotWindowEndMinutes: input.previousEndMinutes,
        slotIntervalMinutes: input.previousInterval,
      });
    }),

  applySlotTemplateSmart: adminProcedure
    .input(
      z.object({
        mode: z.enum(["extend", "full_regen"]),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const event = await getOrCreateEvent(ctx.db);
      const companies = await ctx.db.company.findMany({
        where: { employers: { some: {} } },
        select: { id: true },
      });
      const companyIds = companies.map((c) => c.id);

      if (input.mode === "extend") {
        return extendCompanySlotsToMatchTemplate(ctx.db, event, companyIds);
      }

      return ctx.db.$transaction(async (tx) => {
        await tx.studentSlotBooking.deleteMany({
          where: { slot: { eventId: event.id } },
        });
        await tx.companyTimeSlot.deleteMany({
          where: { eventId: event.id },
        });
        const freshEvent = await tx.event.findUniqueOrThrow({
          where: { id: event.id },
        });
        await ensureCompanySlotsForEvent(
          tx,
          event.id,
          companyIds,
          freshEvent,
        );
        return { added: 0, regen: true };
      });
    }),

  /** Event-wide admin blocks only (every employer blocked at that template time). */
  adminGlobalTimeBlocks: adminProcedure.query(async ({ ctx }) => {
    const event = await getOrCreateEvent(ctx.db);
    const companies = await ctx.db.company.findMany({
      where: { employers: { some: {} } },
      select: { id: true },
    });
    const companyIds = companies.map((c) => c.id);
    const companyCount = companyIds.length;

    const tableCounts = await getCompanyTableCountsForEvent(
      ctx.db,
      event.id,
      companyIds,
    );

    const defs = buildSlotDefinitionsForEvent(event);
    const slots =
      companyCount === 0
        ? []
        : await ctx.db.companyTimeSlot.findMany({
            where: { eventId: event.id, companyId: { in: companyIds } },
          });

    const byCompany = new Map<string, typeof slots>();
    for (const slot of slots) {
      const list = byCompany.get(slot.companyId) ?? [];
      list.push(slot);
      byCompany.set(slot.companyId, list);
    }

    const blocks: {
      startsAtMs: number;
      label: string;
      adminBlockReason: string | null;
      blockedCompanyCount: number;
      companyCount: number;
    }[] = [];

    if (companyCount > 0) {
      for (const def of defs) {
        const defMs = def.startsAt.getTime();
        let reason: string | null = null;
        let blocked = 0;

        for (const companyId of companyIds) {
          const companySlots = byCompany.get(companyId) ?? [];
          const expectedTables = tableCounts.get(companyId) ?? 1;
          const rows = companySlots.filter(
            (s) =>
              s.startsAt.getTime() === defMs || s.label === def.label,
          );
          if (rows.length < expectedTables) continue;
          if (
            rows.length > 0 &&
            rows.every((row) => row.slotKind === "BREAK")
          ) {
            blocked++;
            const withReason = rows.find((r) => r.adminBlockReason);
            if (withReason?.adminBlockReason) reason = withReason.adminBlockReason;
          }
        }

        if (blocked > 0) {
          blocks.push({
            startsAtMs: defMs,
            label: def.label,
            adminBlockReason: reason,
            blockedCompanyCount: blocked,
            companyCount,
          });
        }
      }
    }

    return {
      companyCount,
      blocks,
      templateTimes: defs.map((d) => ({
        startsAtMs: d.startsAt.getTime(),
        label: d.label,
      })),
    };
  }),

  adminSchedulingBoard: adminProcedure.query(async ({ ctx }) => {
    const units = await fetchAdminScheduleUnits(ctx.db);
    return units.map((unit) => ({
      id: unit.id,
      companyId: unit.companyId,
      tableNumber: unit.tableNumber,
      name: unit.name,
      slots: unit.slots.map((slot) => ({
        id: slot.id,
        label: slot.label,
        startsAt: slot.startsAt,
        isBlocked: slot.isBlocked,
        adminBlockReason: slot.adminBlockReason,
        isBooked: slot.isBooked,
        studentName: slot.studentName,
      })),
    }));
  }),

  applyGlobalTimeBlocks: adminProcedure
    .input(
      z.object({
        startsAtMs: z.array(z.number().int()).min(1),
        reason: z.string().trim().min(1).max(500),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const event = await getOrCreateEvent(ctx.db);
      const wanted = new Set(input.startsAtMs);

      const companyIds = (
        await ctx.db.company.findMany({
          where: { employers: { some: {} } },
          select: { id: true },
        })
      ).map((c) => c.id);
      await ensureCompanySlotsForEvent(ctx.db, event.id, companyIds, event);

      const slots = await ctx.db.companyTimeSlot.findMany({
        where: { eventId: event.id },
        include: { booking: true },
      });

      const wantedMinutes = new Set(
        [...wanted].map((ms) => easternMinutesFromUtc(new Date(ms))),
      );
      const targets = slots.filter(
        (s) =>
          wanted.has(s.startsAt.getTime()) ||
          wantedMinutes.has(easternMinutesFromUtc(s.startsAt)),
      );
      if (targets.length === 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "No slots match those times.",
        });
      }

      const booked = targets.find((s) => s.booking);
      if (booked) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: `A student is booked at ${booked.label}. Clear that booking before blocking this time.`,
        });
      }

      await ctx.db.$transaction(
        targets.map((slot) =>
          ctx.db.companyTimeSlot.update({
            where: { id: slot.id },
            data: {
              slotKind: "BREAK",
              adminBlockReason: input.reason,
            },
          }),
        ),
      );

      return { updated: targets.length, times: input.startsAtMs.length };
    }),

  removeGlobalTimeBlocks: adminProcedure
    .input(
      z.object({
        startsAtMs: z.array(z.number().int()).min(1),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const event = await getOrCreateEvent(ctx.db);
      const wanted = new Set(input.startsAtMs);

      const slots = await ctx.db.companyTimeSlot.findMany({
        where: { eventId: event.id, slotKind: "BREAK" },
      });

      const wantedMinutes = new Set(
        [...wanted].map((ms) => easternMinutesFromUtc(new Date(ms))),
      );
      const targets = slots.filter(
        (s) =>
          wanted.has(s.startsAt.getTime()) ||
          wantedMinutes.has(easternMinutesFromUtc(s.startsAt)),
      );
      if (targets.length === 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "No blocked slots match those times.",
        });
      }

      await ctx.db.$transaction(
        targets.map((slot) =>
          ctx.db.companyTimeSlot.update({
            where: { id: slot.id },
            data: {
              slotKind: "BOOKABLE",
              adminBlockReason: null,
            },
          }),
        ),
      );

      return { updated: targets.length };
    }),

  listCompanySlotsAdmin: adminProcedure
    .input(z.object({ companyId: z.string().min(1) }))
    .query(async ({ ctx, input }) => {
      const event = await getOrCreateEvent(ctx.db);
      const slots = await ctx.db.companyTimeSlot.findMany({
        where: { eventId: event.id, companyId: input.companyId },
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
      return slots.map((s) => ({
        id: s.id,
        label: s.label,
        slotKind: s.slotKind,
        startsAt: s.startsAt,
        adminBlockReason: s.adminBlockReason,
        studentName:
          s.booking?.registration.student.fullName ?? null,
        hasBooking: Boolean(s.booking),
      }));
    }),

  applyEmployerSlotBlocks: adminProcedure
    .input(
      z.object({
        slotIds: z.array(z.string().min(1)).min(1),
        reason: z.string().trim().min(1).max(500),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const slots = await ctx.db.companyTimeSlot.findMany({
        where: { id: { in: input.slotIds } },
        include: { booking: true },
      });
      if (slots.length !== input.slotIds.length) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "One or more slots were not found.",
        });
      }
      const booked = slots.find((s) => s.booking);
      if (booked) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: `A student is booked at ${booked.label} for that employer.`,
        });
      }
      await ctx.db.$transaction(
        slots.map((slot) =>
          ctx.db.companyTimeSlot.update({
            where: { id: slot.id },
            data: {
              slotKind: "BREAK",
              adminBlockReason: input.reason,
            },
          }),
        ),
      );
      return { updated: slots.length };
    }),

  removeEmployerSlotBlocks: adminProcedure
    .input(
      z.object({
        slotIds: z.array(z.string().min(1)).min(1),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const slots = await ctx.db.companyTimeSlot.findMany({
        where: { id: { in: input.slotIds }, slotKind: "BREAK" },
      });
      if (slots.length === 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "No blocked slots in that selection.",
        });
      }
      await ctx.db.$transaction(
        slots.map((slot) =>
          ctx.db.companyTimeSlot.update({
            where: { id: slot.id },
            data: { slotKind: "BOOKABLE", adminBlockReason: null },
          }),
        ),
      );
      return { updated: slots.length };
    }),

  updateCompanySlotAdmin: adminProcedure
    .input(
      z.object({
        slotId: z.string().min(1),
        label: z.string().min(1).optional(),
        slotKind: z.enum(["BOOKABLE", "BREAK"]).optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const slot = await ctx.db.companyTimeSlot.findUnique({
        where: { id: input.slotId },
        include: { booking: true },
      });
      if (!slot) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Slot not found." });
      }
      if (input.slotKind === "BREAK" && slot.booking) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Remove the booking before marking this slot as a break.",
        });
      }
      return ctx.db.companyTimeSlot.update({
        where: { id: input.slotId },
        data: {
          label: input.label,
          slotKind: input.slotKind,
        },
      });
    }),

  deleteCompanySlotAdmin: adminProcedure
    .input(z.object({ slotId: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      const slot = await ctx.db.companyTimeSlot.findUnique({
        where: { id: input.slotId },
        include: { booking: true },
      });
      if (!slot) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Slot not found." });
      }
      if (slot.booking) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Cannot delete a booked slot.",
        });
      }
      await ctx.db.companyTimeSlot.delete({ where: { id: input.slotId } });
      return { ok: true };
    }),

  addStandardBreak: adminProcedure
    .input(
      z.object({
        startMinutes: z.number().int().min(0).max(24 * 60),
        endMinutes: z.number().int().min(0).max(24 * 60),
        label: z.string().min(1).default("Break"),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      if (input.endMinutes <= input.startMinutes) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Break end must be after start.",
        });
      }
      const event = await getOrCreateEvent(ctx.db);
      const { getEasternWallParts } = await import("@/lib/event-timezone");

      const companies = await ctx.db.company.findMany({
        where: { employers: { some: {} } },
        select: { id: true },
      });

      let updated = 0;
      for (const company of companies) {
        const slots = await ctx.db.companyTimeSlot.findMany({
          where: { eventId: event.id, companyId: company.id },
          include: { booking: true },
        });
        for (const slot of slots) {
          const w = getEasternWallParts(slot.startsAt);
          const startM = w.hour * 60 + w.minute;
          if (startM >= input.startMinutes && startM < input.endMinutes) {
            if (slot.booking) {
              throw new TRPCError({
                code: "PRECONDITION_FAILED",
                message:
                  "A student is booked during this break window. Clear or move them first.",
              });
            }
            await ctx.db.companyTimeSlot.update({
              where: { id: slot.id },
              data: { slotKind: "BREAK", label: input.label },
            });
            updated++;
          }
        }
      }
      return { updated };
    }),

  listExportCompanies: adminProcedure.query(async ({ ctx }) => {
    const event = await getOrCreateEvent(ctx.db);
    const companies = await ctx.db.company.findMany({
      where: { employers: { some: {} } },
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    });
    const companyIds = companies.map((c) => c.id);
    const tableCounts = await getCompanyTableCountsForEvent(
      ctx.db,
      event.id,
      companyIds,
    );

  return companies.flatMap((company) => {
      const tableCount = tableCounts.get(company.id) ?? 1;
      return Array.from({ length: tableCount }, (_, i) => {
        const tableNumber = i + 1;
        return {
          id: encodeScheduleUnitId(company.id, tableNumber),
          companyId: company.id,
          tableNumber,
          name: formatCompanyScheduleName(
            company.name,
            tableNumber,
            tableCount,
          ),
        };
      });
    });
  }),

  deleteRegisteredStudent: adminProcedure
    .input(z.object({ userId: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      const event = await getOrCreateEvent(ctx.db);
      await ctx.db.$transaction(async (tx) => {
        await removeStudentAccount(tx, input.userId, event.id);
      });
      return { ok: true };
    }),

  updateStudentAccount: adminProcedure
    .input(
      z
        .object({
          userId: z.string().min(1),
          email: z.string().email().optional(),
          password: z.string().min(10).max(72).optional(),
          confirmPassword: z.string().min(10).max(72).optional(),
        })
        .refine(
          (v) => !v.password || v.password === v.confirmPassword,
          {
            message: "Passwords do not match.",
            path: ["confirmPassword"],
          },
        ),
    )
    .mutation(async ({ ctx, input }) => {
      const user = await ctx.db.user.findUnique({
        where: { id: input.userId },
        select: { id: true, role: true },
      });
      if (user?.role !== "STUDENT") {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Student account not found.",
        });
      }

      const data: { email?: string; passwordHash?: string } = {};
      if (input.email) {
        data.email = input.email.toLowerCase();
      }
      if (input.password) {
        data.passwordHash = await bcrypt.hash(input.password, 12);
      }
      if (Object.keys(data).length === 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Nothing to update.",
        });
      }

      await ctx.db.user.update({
        where: { id: user.id },
        data,
      });
      return { ok: true };
    }),

  employerDashboardMetrics: adminProcedure.query(async ({ ctx }) => {
    const event = await getOrCreateEvent(ctx.db);
    const majorLabel = Object.fromEntries(
      SEEKING_MAJORS.map((m) => [m.value, m.label]),
    ) as Record<string, string>;

    const [used, remaining, pending, approved, paidCount, employers] =
      await Promise.all([
        tablesUsed(ctx.db, event.id),
        tablesRemaining(ctx.db, event),
        ctx.db.company.count({
          where: {
            employers: { some: {} },
            approvalStatus: "PENDING",
          },
        }),
        ctx.db.company.count({ where: scheduleCompanyWhere }),
        ctx.db.sponsorship.count({
          where: { eventId: event.id, paidAt: { not: null } },
        }),
        ctx.db.employerProfile.findMany({
          select: { seekingMajors: true, seekingFor: true },
        }),
      ]);

    const seekingByMajor = new Map<string, number>();
    const seekingForCounts = new Map<string, number>();
    for (const ep of employers) {
      for (const raw of ep.seekingMajors) {
        const key = normalizeSeekingMajor(raw);
        seekingByMajor.set(key, (seekingByMajor.get(key) ?? 0) + 1);
      }
      for (const raw of ep.seekingFor) {
        seekingForCounts.set(raw, (seekingForCounts.get(raw) ?? 0) + 1);
      }
    }

    const seekingMajorBreakdown = [...seekingByMajor.entries()]
      .map(([value, count]) => ({
        value,
        label: majorLabel[value] ?? (value === "unknown" ? "Unknown" : value),
        count,
      }))
      .sort((a, b) => b.count - a.count);

    const sponsorships = await ctx.db.sponsorship.findMany({
      where: { eventId: event.id },
      select: { tier: true },
    });
    const byTier = { SILVER: 0, GOLD: 0, PLATINUM: 0 };
    for (const s of sponsorships) {
      byTier[s.tier] += 1;
    }

    return {
      totalTables: event.totalTables,
      tablesUsed: used,
      tablesRemaining: remaining,
      pendingApprovals: pending,
      approvedCompanies: approved,
      paidSponsors: paidCount,
      employerProfiles: employers.length,
      seekingMajorBreakdown,
      seekingForBreakdown: [...seekingForCounts.entries()].map(
        ([value, count]) => ({ value, count }),
      ),
      tierBreakdown: byTier,
    };
  }),

  listRegisteredEmployers: adminProcedure.query(async ({ ctx }) => {
    const event = await getOrCreateEvent(ctx.db);
    const majorLabel = Object.fromEntries(
      SEEKING_MAJORS.map((m) => [m.value, m.label]),
    ) as Record<string, string>;

    const employers = await ctx.db.employerProfile.findMany({
      include: {
        user: { select: { id: true, email: true } },
        company: {
          include: {
            sponsorships: { where: { eventId: event.id } },
            holds: {
              where: { eventId: event.id, status: "HOLD" },
              orderBy: { expiresAt: "desc" },
              take: 1,
            },
          },
        },
      },
      orderBy: { company: { name: "asc" } },
    });

    return employers.map((ep) => {
      const sponsorship = ep.company.sponsorships[0] ?? null;
      const hold = ep.company.holds[0] ?? null;
      const paid = isPaidEmployerSponsorship(sponsorship);
      return {
        userId: ep.user.id,
        companyId: ep.company.id,
        companyName: ep.company.name,
        email: ep.user.email,
        approvalStatus: ep.company.approvalStatus,
        representative1: ep.representative1,
        phone: ep.phone,
        contactEmail: ep.contactEmail,
        seekingLabel: ep.seekingMajors
          .map((v) => majorLabel[v] ?? v)
          .join(", "),
        tier: paid ? (sponsorship?.tier ?? null) : null,
        tables: paid ? (sponsorship?.tables ?? null) : null,
        paidAt: sponsorship?.paidAt ?? null,
        paymentStatus: paid ? ("paid" as const) : ("registered" as const),
        holdExpiresAt: hold?.expiresAt ?? null,
        holdTier: hold?.tier ?? null,
      };
    });
  }),

  searchRegisteredEmployers: adminProcedure
    .input(z.object({ query: z.string().min(2) }))
    .query(async ({ ctx, input }) => {
      const event = await getOrCreateEvent(ctx.db);
      const q = input.query.trim();
      const majorLabel = Object.fromEntries(
        SEEKING_MAJORS.map((m) => [m.value, m.label]),
      ) as Record<string, string>;

      const employers = await ctx.db.employerProfile.findMany({
        where: {
          OR: [
            { company: { name: { contains: q, mode: "insensitive" } } },
            { user: { email: { contains: q, mode: "insensitive" } } },
            { representative1: { contains: q, mode: "insensitive" } },
          ],
        },
        take: 15,
        include: {
          user: { select: { id: true, email: true } },
          company: {
            include: {
              sponsorships: { where: { eventId: event.id } },
              holds: {
                where: { eventId: event.id, status: "HOLD" },
                orderBy: { expiresAt: "desc" },
                take: 1,
              },
            },
          },
        },
      });

      return employers.map((ep) => {
        const sponsorship = ep.company.sponsorships[0] ?? null;
        const hold = ep.company.holds[0] ?? null;
        const paid = isPaidEmployerSponsorship(sponsorship);
        return {
          userId: ep.user.id,
          companyId: ep.company.id,
          companyName: ep.company.name,
          email: ep.user.email,
          approvalStatus: ep.company.approvalStatus,
          representative1: ep.representative1,
          seekingLabel: ep.seekingMajors
            .map((v) => majorLabel[v] ?? v)
            .join(", "),
          tier: paid ? (sponsorship?.tier ?? null) : null,
          paidAt: sponsorship?.paidAt ?? null,
          paymentStatus: paid ? ("paid" as const) : ("registered" as const),
          holdTier: hold?.tier ?? null,
        };
      });
    }),

  setEmployerSponsorshipTier: adminProcedure
    .input(
      z.object({
        companyId: z.string().min(1),
        tier: z.union([
          z.enum(["SILVER", "GOLD", "PLATINUM"]),
          z.null(),
        ]),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const event = await getOrCreateEvent(ctx.db);
      const employer = await ctx.db.employerProfile.findFirst({
        where: { companyId: input.companyId },
        include: { company: true },
      });
      if (!employer) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Employer not found.",
        });
      }

      await ctx.db.sponsorshipHold.updateMany({
        where: {
          eventId: event.id,
          companyId: input.companyId,
          status: "HOLD",
        },
        data: { status: "EXPIRED" },
      });

      const existing = await ctx.db.sponsorship.findUnique({
        where: {
          eventId_companyId: {
            eventId: event.id,
            companyId: input.companyId,
          },
        },
      });

      if (input.tier === null) {
        const priorTables =
          existing && isPaidEmployerSponsorship(existing)
            ? normalizeTableCount(existing.tables)
            : 0;
        if (existing) {
          await ctx.db.sponsorship.delete({
            where: { id: existing.id },
          });
        }
        if (priorTables > 1) {
          await trimCompanyTablesAboveCount(
            ctx.db,
            event.id,
            input.companyId,
            1,
          );
        }
        if (employer.company.approvalStatus === "APPROVED") {
          await ensureCompanySlotsForEvent(
            ctx.db,
            event.id,
            [input.companyId],
            event,
          );
        }
        return { ok: true };
      }

      const tierMap = eventTierConfig(event);
      const config = tierMap[input.tier];

      if (
        existing &&
        isPaidEmployerSponsorship(existing) &&
        existing.tier === input.tier &&
        normalizeTableCount(existing.tables) === config.tables
      ) {
        return { ok: true };
      }

      const currentTables =
        existing && isPaidEmployerSponsorship(existing)
          ? normalizeTableCount(existing.tables)
          : 0;
      const needed = normalizeTableCount(config.tables);
      const tableDelta = needed - currentTables;
      if (tableDelta > 0) {
        const remaining = await tablesRemaining(ctx.db, event);
        if (tableDelta > remaining) {
          throw new TRPCError({
            code: "PRECONDITION_FAILED",
            message: `Not enough tables left (need ${needed} total, only ${remaining} available).`,
          });
        }
      } else if (tableDelta < 0) {
        await trimCompanyTablesAboveCount(
          ctx.db,
          event.id,
          input.companyId,
          needed,
        );
      }

      await ctx.db.sponsorship.upsert({
        where: {
          eventId_companyId: {
            eventId: event.id,
            companyId: input.companyId,
          },
        },
        create: {
          eventId: event.id,
          companyId: input.companyId,
          tier: input.tier,
          tables: needed,
          paidAt: new Date(),
        },
        update: {
          tier: input.tier,
          tables: needed,
          paidAt: existing?.paidAt ?? new Date(),
        },
      });

      await ensureCompanySlotsForEvent(
        ctx.db,
        event.id,
        [input.companyId],
        event,
      );

      return { ok: true };
    }),

  approveEmployerCompany: adminProcedure
    .input(z.object({ companyId: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      const event = await getOrCreateEvent(ctx.db);
      const company = await ctx.db.company.findFirst({
        where: { id: input.companyId, employers: { some: {} } },
      });
      if (!company) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Company not found.",
        });
      }
      if (company.approvalStatus === "APPROVED") {
        return { ok: true };
      }
      await ctx.db.company.update({
        where: { id: company.id },
        data: { approvalStatus: "APPROVED" },
      });
      await ensureCompanySlotsForEvent(ctx.db, event.id, [company.id], event);
      return { ok: true };
    }),

  denyEmployerCompany: adminProcedure
    .input(z.object({ companyId: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      const event = await getOrCreateEvent(ctx.db);
      const company = await ctx.db.company.findFirst({
        where: { id: input.companyId, employers: { some: {} } },
      });
      if (!company) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Company not found.",
        });
      }
      await ctx.db.$transaction(async (tx) => {
        await removeEmployerCompany(tx, company.id, event.id);
      });
      return { ok: true };
    }),

  updateEmployerAccount: adminProcedure
    .input(
      z
        .object({
          userId: z.string().min(1),
          email: z.string().email().optional(),
          password: z.string().min(10).max(72).optional(),
          confirmPassword: z.string().min(10).max(72).optional(),
        })
        .refine((v) => !v.password || v.password === v.confirmPassword, {
          message: "Passwords do not match.",
          path: ["confirmPassword"],
        }),
    )
    .mutation(async ({ ctx, input }) => {
      const user = await ctx.db.user.findUnique({
        where: { id: input.userId },
        select: { id: true, role: true },
      });
      if (user?.role !== "EMPLOYER") {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Employer account not found.",
        });
      }

      const data: { email?: string; passwordHash?: string } = {};
      if (input.email) {
        data.email = input.email.toLowerCase();
      }
      if (input.password) {
        data.passwordHash = await bcrypt.hash(input.password, 12);
      }
      if (Object.keys(data).length === 0) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Nothing to update.",
        });
      }

      await ctx.db.user.update({
        where: { id: user.id },
        data,
      });
      return { ok: true };
    }),

  masterPlanBoard: adminProcedure.query(async ({ ctx }) => {
    const units = await fetchAdminScheduleUnits(ctx.db);
    return units.map((unit) => {
      const slots = unit.slots.map((slot) => ({
        id: slot.id,
        label: slot.label,
        slotKind: slot.slotKind,
        adminBlockReason: slot.adminBlockReason,
        studentName: slot.studentName,
      }));
      const bookedCount = slots.filter(
        (s) => s.slotKind === "BOOKABLE" && s.studentName,
      ).length;
      return {
        id: unit.id,
        name: unit.name,
        bookedCount,
        slotCount: slots.length,
        slots,
      };
    });
  }),
});