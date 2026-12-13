import bcrypt from "bcryptjs";
import { TRPCError } from "@trpc/server";
import { z } from "zod";

import {
  COMPANY_DESCRIPTION_MAX_CHARS,
  COMPANY_DESCRIPTION_MIN_CHARS,
} from "@/lib/company-description";
import { normalizeCompanyWebsite } from "@/lib/company-website";
import { getOrCreateEvent } from "@/server/api/event";
import { isEmployerSignupOpen } from "@/server/api/registration";
import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "@/server/api/trpc";

const companyDescriptionSchema = z
  .string()
  .trim()
  .min(
    COMPANY_DESCRIPTION_MIN_CHARS,
    `Company description must be at least ${COMPANY_DESCRIPTION_MIN_CHARS} characters.`,
  )
  .max(
    COMPANY_DESCRIPTION_MAX_CHARS,
    `Company description must be at most ${COMPANY_DESCRIPTION_MAX_CHARS} characters.`,
  );

const companyProfileFields = {
  companyName: z.string().min(1).max(200),
  website: z.string().min(1).max(500),
  description: companyDescriptionSchema,
  logoObjectKey: z.string().min(1).max(500),
  phone: z.string().min(1),
  representative1: z.string().min(1),
  representative2: z.string().optional(),
  representative3: z.string().optional(),
  representative4: z.string().optional(),
  seekingMajors: z.array(z.string()).min(1),
  seekingFor: z.array(z.string()).min(1),
};

export const employerRouter = createTRPCRouter({
  register: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        password: z.string().min(10).max(72),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const event = await getOrCreateEvent(ctx.db);
      if (!(await isEmployerSignupOpen(ctx.db, event))) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Employer registration is closed for this event.",
        });
      }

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
        data: { email, passwordHash, role: "EMPLOYER" },
      });

      return { ok: true };
    }),

  getOnboardingStatus: protectedProcedure.query(async ({ ctx }) => {
    const employer = await ctx.db.employerProfile.findUnique({
      where: { userId: ctx.session.user.id },
      include: { company: true },
    });

    return {
      complete: employer !== null,
      employer,
      email: ctx.session.user.email ?? null,
    };
  }),

  completeOnboarding: protectedProcedure
    .input(z.object(companyProfileFields))
    .mutation(async ({ ctx, input }) => {
      if (!ctx.session.user.email) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Your account has no email.",
        });
      }

      const existing = await ctx.db.employerProfile.findUnique({
        where: { userId: ctx.session.user.id },
      });

      if (existing) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "You already completed employer registration.",
        });
      }

      const website = normalizeCompanyWebsite(input.website);
      try {
        new URL(website);
      } catch {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Enter a valid company website URL.",
        });
      }

      return ctx.db.$transaction(async (tx) => {
        const company = await tx.company.create({
          data: {
            name: input.companyName,
            website,
            description: input.description.trim(),
            logoObjectKey: input.logoObjectKey,
          },
        });

        await tx.user.update({
          where: { id: ctx.session.user.id },
          data: { name: input.companyName.trim() },
        });

        return tx.employerProfile.create({
          data: {
            userId: ctx.session.user.id,
            companyId: company.id,
            phone: input.phone,
            contactEmail: ctx.session.user.email?.toLowerCase() ?? null,
            representative1: input.representative1,
            representative2: input.representative2?.trim()
              ? input.representative2.trim()
              : null,
            representative3: input.representative3?.trim()
              ? input.representative3.trim()
              : null,
            representative4: input.representative4?.trim()
              ? input.representative4.trim()
              : null,
            seekingMajors: input.seekingMajors,
            seekingFor: input.seekingFor,
          },
          include: { company: true },
        });
      });
    }),

  updateProfile: protectedProcedure
    .input(z.object(companyProfileFields))
    .mutation(async ({ ctx, input }) => {
      const employer = await ctx.db.employerProfile.findUnique({
        where: { userId: ctx.session.user.id },
      });
      if (!employer) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Complete employer registration first.",
        });
      }

      const website = normalizeCompanyWebsite(input.website);
      try {
        new URL(website);
      } catch {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Enter a valid company website URL.",
        });
      }

      return ctx.db.$transaction(async (tx) => {
        await tx.company.update({
          where: { id: employer.companyId },
          data: {
            name: input.companyName,
            website,
            description: input.description.trim(),
            logoObjectKey: input.logoObjectKey,
          },
        });
        await tx.user.update({
          where: { id: ctx.session.user.id },
          data: { name: input.companyName.trim() },
        });
        return tx.employerProfile.update({
          where: { id: employer.id },
          data: {
            phone: input.phone,
            representative1: input.representative1,
            representative2: input.representative2?.trim()
              ? input.representative2.trim()
              : null,
            representative3: input.representative3?.trim()
              ? input.representative3.trim()
              : null,
            representative4: input.representative4?.trim()
              ? input.representative4.trim()
              : null,
            seekingMajors: input.seekingMajors,
            seekingFor: input.seekingFor,
          },
          include: { company: true },
        });
      });
    }),
});
