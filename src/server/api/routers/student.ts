import bcrypt from "bcryptjs";
import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { SEEKING_MAJORS } from "@/data/employer-options";
import {
  encodeScheduleUnitId,
  formatCompanyScheduleName,
  getCompanyTableCountsForEvent,
} from "@/server/api/company-tables";
import {
  buildSlotDefinitionsForEvent,
  easternMinutesFromUtc,
  ensureCompanySlots,
  ensureCompanySlotsForEvent,
  getOrCreateEvent,
  mapCompanySlotsToTemplate,
  MAX_STUDENT_SLOT_BOOKINGS,
} from "@/server/api/event";
import { scheduleCompanyWhere } from "@/server/api/employer-companies";
import {
  getStudentPortalPhase,
  isStudentRegistrationOpen,
} from "@/server/api/registration";
import {
  formatEventDate,
  nextAnnualEventDate,
} from "@/lib/event-timezone";
import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "@/server/api/trpc";

const majorLabel = Object.fromEntries(
  SEEKING_MAJORS.map((m) => [m.value, m.label]),
) as Record<string, string>;

async function assertStudentRegistrationOpen(
  db: Parameters<typeof getOrCreateEvent>[0],
) {
  const event = await getOrCreateEvent(db);
  if (!isStudentRegistrationOpen(event)) {
    throw new TRPCError({
      code: "PRECONDITION_FAILED",
      message: "Student registration is closed for this event.",
    });
  }
}

async function requireStudentRole(
  db: {
    user: {
      findUnique: (args: {
        where: { id: string };
        select: { role: true };
      }) => Promise<{ role: "STUDENT" | "EMPLOYER" | "ADMIN" } | null>;
    };
  },
  sessionUser: { id: string; role?: "STUDENT" | "EMPLOYER" | "ADMIN" },
) {
  let role = sessionUser.role;
  if (!role) {
    const user = await db.user.findUnique({
      where: { id: sessionUser.id },
      select: { role: true },
    });
    role = user?.role;
  }
  if (role !== "STUDENT") {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Student account required. Log out and log back in.",
    });
  }
}

export const studentRouter = createTRPCRouter({
  register: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        password: z.string().min(10).max(72),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await assertStudentRegistrationOpen(ctx.db);

      const email = input.email.toLowerCase();
      const existing = await ctx.db.user.findUnique({ where: { email } });
      if (existing) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "An account with that email already exists.",
        });
      }

      const passwordHash = await bcrypt.hash(input.password, 12);
      await ctx.db.user.create({
        data: { email, passwordHash, role: "STUDENT" },
      });
      return { ok: true };
    }),

  getRegistrationPage: protectedProcedure.query(async ({ ctx }) => {
    await requireStudentRole(ctx.db, ctx.session.user);

    const event = await getOrCreateEvent(ctx.db);
    const profile = await ctx.db.studentProfile.findUnique({
      where: { userId: ctx.session.user.id },
      include: {
        registrations: {
          where: { eventId: event.id },
        },
      },
    });

    const registration = profile?.registrations[0] ?? null;
    const portalPhase = getStudentPortalPhase(event);
    const studentRegistrationOpen = isStudentRegistrationOpen(event);

    const myBookings =
      registration != null
        ? await ctx.db.studentSlotBooking.findMany({
            where: { registrationId: registration.id },
            include: {
              slot: { include: { company: { select: { id: true, name: true } } } },
            },
            orderBy: { slot: { startsAt: "asc" } },
          })
        : [];

    const bookingCompanyIds = [
      ...new Set(myBookings.map((b) => b.slot.companyId)),
    ];
    const tableCounts = await getCompanyTableCountsForEvent(
      ctx.db,
      event.id,
      bookingCompanyIds,
    );

    const nextEventDate = nextAnnualEventDate(event.startsAt);

    return {
      event: {
        id: event.id,
        name: event.name,
        startsAt: event.startsAt,
        endsAt: event.endsAt,
      },
      portalPhase,
      studentRegistrationOpen,
      nextEventDateLabel: nextEventDate ? formatEventDate(nextEventDate) : null,
      email: ctx.session.user.email ?? null,
      profile: profile
        ? {
            fullName: profile.fullName,
            gradYear: profile.gradYear,
            major: profile.major,
          }
        : null,
      registration,
      myBookings: myBookings.map((b) => {
        const tableCount = tableCounts.get(b.slot.companyId) ?? 1;
        return {
          id: b.id,
          slotId: b.slotId,
          companyId: b.slot.companyId,
          companyName: formatCompanyScheduleName(
            b.slot.company.name,
            b.slot.tableNumber,
            tableCount,
          ),
          label: b.slot.label,
          startsAt: b.slot.startsAt,
          endsAt: b.slot.endsAt,
        };
      }),
    };
  }),

  updateRegistration: protectedProcedure
    .input(
      z
        .object({
          fullName: z.string().min(1),
          gradYear: z.number().int().min(2000).max(2100),
          major: z.string().min(1),
          resumeObjectKey: z.string().min(1).optional(),
          resumeFileName: z.string().min(1).optional(),
        })
        .refine(
          (v) =>
            (!v.resumeObjectKey && !v.resumeFileName) ||
            (Boolean(v.resumeObjectKey) && Boolean(v.resumeFileName)),
          { message: "Resume upload is incomplete." },
        ),
    )
    .mutation(async ({ ctx, input }) => {
      await requireStudentRole(ctx.db, ctx.session.user);

      const event = await getOrCreateEvent(ctx.db);

      return ctx.db.$transaction(async (tx) => {
        const profile = await tx.studentProfile.findUnique({
          where: { userId: ctx.session.user.id },
        });
        if (!profile) {
          throw new TRPCError({
            code: "PRECONDITION_FAILED",
            message: "Complete student registration first.",
          });
        }

        const registration = await tx.studentRegistration.findUnique({
          where: {
            eventId_studentId: {
              eventId: event.id,
              studentId: profile.id,
            },
          },
        });
        if (!registration) {
          throw new TRPCError({
            code: "PRECONDITION_FAILED",
            message: "Complete student registration first.",
          });
        }

        await tx.studentProfile.update({
          where: { id: profile.id },
          data: {
            fullName: input.fullName,
            gradYear: input.gradYear,
            major: input.major,
          },
        });

        await tx.user.update({
          where: { id: ctx.session.user.id },
          data: { name: input.fullName.trim() },
        });

        if (input.resumeObjectKey && input.resumeFileName) {
          await tx.studentRegistration.update({
            where: { id: registration.id },
            data: {
              resumeObjectKey: input.resumeObjectKey,
              resumeFileName: input.resumeFileName,
            },
          });
        }

        return { ok: true };
      });
    }),

  completeRegistration: protectedProcedure
    .input(
      z.object({
        fullName: z.string().min(1),
        gradYear: z.number().int().min(2000).max(2100),
        major: z.string().min(1),
        resumeObjectKey: z.string().min(1),
        resumeFileName: z.string().min(1),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await requireStudentRole(ctx.db, ctx.session.user);
      await assertStudentRegistrationOpen(ctx.db);

      const event = await getOrCreateEvent(ctx.db);

      return ctx.db.$transaction(async (tx) => {
        const profile = await tx.studentProfile.upsert({
          where: { userId: ctx.session.user.id },
          create: {
            userId: ctx.session.user.id,
            fullName: input.fullName,
            gradYear: input.gradYear,
            major: input.major,
          },
          update: {
            fullName: input.fullName,
            gradYear: input.gradYear,
            major: input.major,
          },
        });

        await tx.user.update({
          where: { id: ctx.session.user.id },
          data: { name: input.fullName.trim() },
        });

        const existing = await tx.studentRegistration.findUnique({
          where: {
            eventId_studentId: {
              eventId: event.id,
              studentId: profile.id,
            },
          },
        });
        if (existing) {
          throw new TRPCError({
            code: "CONFLICT",
            message: "You already registered for this event.",
          });
        }

        return tx.studentRegistration.create({
          data: {
            eventId: event.id,
            studentId: profile.id,
            resumeObjectKey: input.resumeObjectKey,
            resumeFileName: input.resumeFileName,
          },
        });
      });
    }),

  getScheduleBoard: protectedProcedure.query(async ({ ctx }) => {
    await requireStudentRole(ctx.db, ctx.session.user);

    const event = await getOrCreateEvent(ctx.db);
    const portalPhase = getStudentPortalPhase(event);
    const schedulingOpen = portalPhase === "REGISTRATION";

    const profile = await ctx.db.studentProfile.findUnique({
      where: { userId: ctx.session.user.id },
    });

    if (!profile) {
      return {
        needsRegistration: true as const,
        portalPhase,
        schedulingOpen,
        event: { id: event.id, name: event.name },
        maxSlots: MAX_STUDENT_SLOT_BOOKINGS,
        myBookingCount: 0,
        registrationId: null,
        companies: [],
        myBookings: [],
      };
    }

    const registration = await ctx.db.studentRegistration.findUnique({
      where: {
        eventId_studentId: {
          eventId: event.id,
          studentId: profile.id,
        },
      },
    });

    if (!registration) {
      return {
        needsRegistration: true as const,
        portalPhase,
        schedulingOpen,
        event: { id: event.id, name: event.name },
        maxSlots: MAX_STUDENT_SLOT_BOOKINGS,
        myBookingCount: 0,
        registrationId: null,
        companies: [],
        myBookings: [],
      };
    }

    const myBookingsRaw = await ctx.db.studentSlotBooking.findMany({
      where: { registrationId: registration.id },
      include: {
        slot: { include: { company: { select: { id: true, name: true } } } },
      },
      orderBy: { slot: { startsAt: "asc" } },
    });

    const myBookingCompanyIds = [
      ...new Set(myBookingsRaw.map((b) => b.slot.companyId)),
    ];
    const myBookingTableCounts = await getCompanyTableCountsForEvent(
      ctx.db,
      event.id,
      myBookingCompanyIds,
    );

    const myBookings = myBookingsRaw.map((b) => {
      const tableCount = myBookingTableCounts.get(b.slot.companyId) ?? 1;
      return {
        id: b.id,
        slotId: b.slotId,
        companyId: b.slot.companyId,
        companyName: formatCompanyScheduleName(
          b.slot.company.name,
          b.slot.tableNumber,
          tableCount,
        ),
        label: b.slot.label,
        startsAt: b.slot.startsAt,
        endsAt: b.slot.endsAt,
      };
    });

    if (!schedulingOpen) {
      return {
        needsRegistration: false as const,
        portalPhase,
        schedulingOpen,
        event: { id: event.id, name: event.name },
        maxSlots: MAX_STUDENT_SLOT_BOOKINGS,
        myBookingCount: myBookings.length,
        registrationId: registration.id,
        myBookings,
        companies: [],
      };
    }

    const companies = await ctx.db.company.findMany({
      where: {
        ...scheduleCompanyWhere,
        sponsorships: {
          some: { eventId: event.id, paidAt: { not: null } },
        },
      },
      orderBy: { name: "asc" },
      include: {
        employers: {
          take: 1,
          select: { seekingMajors: true },
        },
      },
    });

    const companyIds = companies.map((c) => c.id);
    await ensureCompanySlotsForEvent(ctx.db, event.id, companyIds, event);

    const slotTemplate = buildSlotDefinitionsForEvent(event);

    const slots =
      companyIds.length === 0
        ? []
        : await ctx.db.companyTimeSlot.findMany({
            where: {
              eventId: event.id,
              companyId: { in: companyIds },
            },
            include: {
              booking: { select: { id: true, registrationId: true } },
            },
            orderBy: { startsAt: "asc" },
          });

    const byCompany = new Map<string, typeof slots>();
    for (const slot of slots) {
      const list = byCompany.get(slot.companyId) ?? [];
      list.push(slot);
      byCompany.set(slot.companyId, list);
    }

    const tableCounts = await getCompanyTableCountsForEvent(
      ctx.db,
      event.id,
      companyIds,
    );

    const myBookingCount = myBookings.length;
    const myBookedSlotIds = new Set(myBookings.map((b) => b.slotId));

    const scheduleUnits = companies.flatMap((company) => {
      const tableCount = tableCounts.get(company.id) ?? 1;
      const seeking = company.employers[0]?.seekingMajors ?? [];
      const companySlots = byCompany.get(company.id) ?? [];

      return Array.from({ length: tableCount }, (_, i) => {
        const tableNumber = i + 1;
        const companyRows = mapCompanySlotsToTemplate(
          slotTemplate,
          companySlots,
          myBookedSlotIds,
          tableNumber,
        );
        const unitSlots = companyRows.map((slot) => {
          const isBreak = slot.slotKind === "BREAK";
          const booked = slot.booking !== null;
          const isMine = slot.booking?.registrationId === registration.id;
          return {
            id: slot.id,
            label: slot.label,
            startsAt: slot.startsAt,
            endsAt: slot.endsAt,
            isBreak,
            isMine,
            isTaken: !isBreak && booked && !isMine,
          };
        });
        const openCount = unitSlots.filter(
          (s) => !s.isBreak && !s.isTaken && !s.isMine,
        ).length;
        return {
          id: encodeScheduleUnitId(company.id, tableNumber),
          companyId: company.id,
          tableNumber,
          name: formatCompanyScheduleName(
            company.name,
            tableNumber,
            tableCount,
          ),
          seekingMajors: seeking,
          seekingLabel: seeking.map((v) => majorLabel[v] ?? v).join(", "),
          openSlotCount: openCount,
          isFull: openCount === 0 && !unitSlots.some((s) => s.isMine),
          slots: unitSlots,
        };
      });
    });

    return {
      needsRegistration: false as const,
      portalPhase,
      schedulingOpen,
      event: { id: event.id, name: event.name },
      maxSlots: MAX_STUDENT_SLOT_BOOKINGS,
      myBookingCount,
      registrationId: registration.id,
      myBookings,
      companies: scheduleUnits,
    };
  }),

  toggleSlotBooking: protectedProcedure
    .input(z.object({ slotId: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      await requireStudentRole(ctx.db, ctx.session.user);
      await assertStudentRegistrationOpen(ctx.db);

      const event = await getOrCreateEvent(ctx.db);
      const profile = await ctx.db.studentProfile.findUnique({
        where: { userId: ctx.session.user.id },
      });
      if (!profile) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Complete student registration first.",
        });
      }

      const registration = await ctx.db.studentRegistration.findUnique({
        where: {
          eventId_studentId: {
            eventId: event.id,
            studentId: profile.id,
          },
        },
      });
      if (!registration) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Complete student registration first.",
        });
      }

      const slot = await ctx.db.companyTimeSlot.findFirst({
        where: { id: input.slotId, eventId: event.id },
        include: { booking: true },
      });
      if (!slot) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Time slot not found.",
        });
      }

      if (slot.slotKind === "BREAK") {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "This time is reserved as a break.",
        });
      }

      await ensureCompanySlots(ctx.db, event.id, slot.companyId, event);

      let slotAfterReconcile = await ctx.db.companyTimeSlot.findFirst({
        where: { id: input.slotId, eventId: event.id },
        include: { booking: true },
      });
      if (!slotAfterReconcile) {
        const template = buildSlotDefinitionsForEvent(event);
        const def = template.find((d) => d.label === slot.label);
        if (def) {
          slotAfterReconcile = await ctx.db.companyTimeSlot.findFirst({
            where: {
              eventId: event.id,
              companyId: slot.companyId,
              startsAt: def.startsAt,
            },
            include: { booking: true },
          });
        }
      }
      if (!slotAfterReconcile) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Time slot not found.",
        });
      }

      if (slotAfterReconcile.booking?.registrationId === registration.id) {
        await ctx.db.studentSlotBooking.delete({
          where: { id: slotAfterReconcile.booking.id },
        });
        return { booked: false, companyId: slotAfterReconcile.companyId };
      }

      if (slotAfterReconcile.booking) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "That time slot is already taken.",
        });
      }

      const myBookings = await ctx.db.studentSlotBooking.findMany({
        where: { registrationId: registration.id },
        include: { slot: true },
      });

      if (myBookings.length >= MAX_STUDENT_SLOT_BOOKINGS) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: `You can only select up to ${MAX_STUDENT_SLOT_BOOKINGS} time slots.`,
        });
      }

      if (
        myBookings.some(
          (b) =>
            b.slot.companyId === slotAfterReconcile.companyId &&
            b.slot.tableNumber === slotAfterReconcile.tableNumber,
        )
      ) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "You can only book one time slot per company table.",
        });
      }

      const targetMinute = easternMinutesFromUtc(slotAfterReconcile.startsAt);
      if (
        myBookings.some(
          (b) => easternMinutesFromUtc(b.slot.startsAt) === targetMinute,
        )
      ) {
        throw new TRPCError({
          code: "CONFLICT",
          message:
            "You already have a meeting at this time with another company.",
        });
      }

      try {
        await ctx.db.$transaction(async (tx) => {
          const fresh = await tx.companyTimeSlot.findUnique({
            where: { id: slotAfterReconcile.id },
            include: { booking: true },
          });
          if (fresh?.eventId !== event.id) {
            throw new TRPCError({
              code: "NOT_FOUND",
              message: "Time slot not found.",
            });
          }
          if (fresh.slotKind === "BREAK") {
            throw new TRPCError({
              code: "BAD_REQUEST",
              message: "This time is reserved as a break.",
            });
          }
          if (fresh.booking) {
            throw new TRPCError({
              code: "CONFLICT",
              message: "That time slot is already taken.",
            });
          }
          await tx.studentSlotBooking.create({
            data: {
              registrationId: registration.id,
              slotId: fresh.id,
            },
          });
        });
      } catch (e) {
        if (e instanceof TRPCError) throw e;
        throw new TRPCError({
          code: "CONFLICT",
          message: "That time slot is already taken.",
        });
      }

      return { booked: true, companyId: slotAfterReconcile.companyId };
    }),
});