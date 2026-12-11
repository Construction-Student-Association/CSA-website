import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import { type DefaultSession, type NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

import { isAdminDevLoginEnabled } from "@/server/api/admin-auth";
import { db } from "@/server/db";
import type { Role } from "../../../generated/prisma";

declare module "next-auth" {
  interface Session extends DefaultSession {
    user: {
      id: string;
      role: Role;
    } & DefaultSession["user"];
  }

  interface User {
    role?: Role;
  }
}

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const authConfig = {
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
        const user = await db.user.findUnique({ where: { email } });
        if (!user?.passwordHash) return null;

        const valid = await bcrypt.compare(
          parsed.data.password,
          user.passwordHash,
        );
        if (!valid) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),
    Credentials({
      id: "admin",
      name: "Admin",
      credentials: {
        ucId: { label: "Executive username (6+2)", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(raw) {
        const ucId = String(raw?.ucId ?? "").trim();
        const password = String(raw?.password ?? "");
        if (!ucId || !password) return null;

        if (isAdminDevLoginEnabled()) {
          return {
            id: `admin-dev:${ucId}`,
            email: `${ucId}@admin.csa.local`,
            name: "CSA Admin",
            role: "ADMIN" as Role,
          };
        }

        const email = `${ucId.toLowerCase()}@admin.csa.local`;
        const user = await db.user.findUnique({ where: { email } });
        if (!user?.passwordHash || user.role !== "ADMIN") return null;

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),
  ],
  adapter: PrismaAdapter(db),
  session: { strategy: "jwt" },
  callbacks: {
    jwt: ({ token, user }) => {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    session: ({ session, token }) => ({
      ...session,
      user: {
        ...session.user,
        id: token.id as string,
        role: token.role as Role,
      },
    }),
  },
} satisfies NextAuthConfig;