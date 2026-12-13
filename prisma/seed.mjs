import bcrypt from "bcryptjs";
import { PrismaClient } from "../generated/prisma/index.js";

const db = new PrismaClient();

/**
 * Bootstrap / refresh the officer admin account from env.
 * Set ADMIN_SEED_EMAIL and ADMIN_SEED_PASSWORD in .env (never hard-coded in auth).
 */
async function main() {
  const email = process.env.ADMIN_SEED_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_SEED_PASSWORD;
  const name = process.env.ADMIN_SEED_NAME?.trim() || "CSA Officer";

  if (!email || !password) {
    console.error(
      "Skip admin seed: set ADMIN_SEED_EMAIL and ADMIN_SEED_PASSWORD in the environment.",
    );
    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await db.user.upsert({
    where: { email },
    create: {
      email,
      name,
      role: "ADMIN",
      passwordHash,
    },
    update: {
      name,
      role: "ADMIN",
      passwordHash,
    },
  });

  console.log(`Admin user ready: ${user.email} (${user.id})`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.$disconnect();
  });
