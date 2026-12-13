import bcrypt from "bcryptjs";
import { PrismaClient } from "../generated/prisma/index.js";

const db = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_SEED_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_SEED_PASSWORD;

  console.log("ADMIN_SEED_EMAIL set:", Boolean(email));
  console.log("ADMIN_SEED_PASSWORD set:", Boolean(password));

  const url = process.env.DATABASE_URL ?? "";
  const looksBroken = url.includes("DIRECT_URL=") || !url.startsWith("postgres");
  console.log("DATABASE_URL looks broken:", looksBroken);
  console.log(
    "DATABASE_URL preview:",
    url.replace(/:[^:@/]+@/, ":***@").slice(0, 100),
  );

  const admins = await db.user.findMany({
    where: { role: "ADMIN" },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      passwordHash: true,
    },
  });
  console.log("admin count:", admins.length);

  for (const a of admins) {
    const matches =
      a.passwordHash && password
        ? await bcrypt.compare(password, a.passwordHash)
        : false;
    console.log({
      email: a.email,
      name: a.name,
      hasHash: Boolean(a.passwordHash),
      passwordMatchesSeed: matches,
    });
  }

  if (email) {
    const exact = await db.user.findFirst({
      where: { email, role: "ADMIN" },
      select: { email: true },
    });
    const local = email.split("@")[0] ?? "";
    const byLocal = await db.user.findFirst({
      where: {
        role: "ADMIN",
        email: { startsWith: `${local}@`, mode: "insensitive" },
      },
      select: { email: true },
    });
    console.log("exact email lookup:", exact?.email ?? null);
    console.log("local-part lookup:", byLocal?.email ?? null);
  }
}

main()
  .catch((e) => {
    console.error("check failed:", e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.$disconnect();
  });
