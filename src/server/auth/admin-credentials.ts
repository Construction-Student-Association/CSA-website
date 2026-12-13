import type { PrismaClient } from "../../../generated/prisma";

/**
 * Resolve an officer login identifier to a DB user.
 * Accepts a full email, or the local part only (e.g. `csa.cincinnati`
 * for `csa.cincinnati@gmail.com`). Lookup is always against stored users —
 * no emails are hard-coded here.
 */
export async function findAdminUserByLogin(
  db: PrismaClient,
  rawLogin: string,
) {
  const login = rawLogin.trim().toLowerCase();
  if (!login) return null;

  if (login.includes("@")) {
    return db.user.findFirst({
      where: { email: login, role: "ADMIN" },
    });
  }

  return db.user.findFirst({
    where: {
      role: "ADMIN",
      email: { startsWith: `${login}@`, mode: "insensitive" },
    },
  });
}
