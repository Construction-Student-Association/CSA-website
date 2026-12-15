import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import { type NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

import { findAdminUserByLogin } from "@/server/auth/admin-credentials";
import { db } from "@/server/db";
import type { Role } from "../../../generated/prisma";

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

function nonempty(value: string | null | undefined): string | null {
  if (value == null || value.length === 0) return null;
  return value;
}

/** Student full name, employer company name, or officer display name. */
async function resolveDisplayName(
  userId: string,
  role: Role,
): Promise<string | null> {
  const user = await db.user.findUnique({
    where: { id: userId },
    include: {
      student: true,
      employer: { include: { company: true } },
    },
  });
  if (!user) return null;

  if (role === "STUDENT" || user.role === "STUDENT") {
    return nonempty(user.student?.fullName?.trim());
  }
  if (role === "EMPLOYER" || user.role === "EMPLOYER") {
    return nonempty(user.employer?.company.name?.trim());
  }
  if (role === "ADMIN" || user.role === "ADMIN") {
    return (
      nonempty(user.name?.trim()) ??
      nonempty(user.email?.split("@")[0] ?? null)
    );
  }

  return nonempty(user.name?.trim());
}

export const authConfig = {
  trustHost: true,
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(raw) {
        const parsed = credentialsSchema.safeParse(raw);
        if (!parsed.success) return null;

        const email = parsed.data.email.toLowerCase();
        const user = await db.user.findUnique({
          where: { email },
          include: {
            student: true,
            employer: { include: { company: true } },
          },
        });
        if (!user?.passwordHash) return null;

        const valid = await bcrypt.compare(
          parsed.data.password,
          user.passwordHash,
        );
        if (!valid) return null;

        const displayName =
          nonempty(
            user.role === "STUDENT" ? user.student?.fullName?.trim() : null,
          ) ??
          nonempty(
            user.role === "EMPLOYER"
              ? user.employer?.company.name?.trim()
              : null,
          ) ??
          nonempty(user.name?.trim());

        if (displayName && displayName !== user.name) {
          await db.user.update({
            where: { id: user.id },
            data: { name: displayName },
          });
        }

        return {
          id: user.id,
          email: user.email,
          name: displayName,
          role: user.role,
        };
      },
    }),
    Credentials({
      id: "admin",
      name: "Admin",
      credentials: {
        ucId: { label: "Email or username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(raw) {
        const loginRaw = raw?.ucId;
        const passwordRaw = raw?.password;
        const login = typeof loginRaw === "string" ? loginRaw.trim() : "";
        const password = typeof passwordRaw === "string" ? passwordRaw : "";
        if (!login || !password) return null;

        const user = await findAdminUserByLogin(db, login);
        if (!user?.passwordHash || user.role !== "ADMIN") return null;

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) return null;

        const displayName =
          nonempty(user.name?.trim()) ??
          nonempty(user.email?.split("@")[0] ?? null);

        return {
          id: user.id,
          email: user.email,
          name: displayName,
          role: user.role,
        };
      },
    }),
  ],
  adapter: PrismaAdapter(db),
  session: { strategy: "jwt" },
  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.name = user.name;
      }

      const userId = token.id as string | undefined;
      const role = token.role as Role | undefined;
      if (userId && role) {
        const displayName = await resolveDisplayName(userId, role);
        if (displayName) {
          token.name = displayName;
        }
      }

      return token;
    },
    session: ({ session, token }) => ({
      ...session,
      user: {
        ...session.user,
        id: token.id as string,
        role: token.role as Role,
        name: token.name ?? null,
      },
    }),
  },
} satisfies NextAuthConfig;
