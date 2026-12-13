import { env } from "@/env";
import { PrismaClient } from "../../generated/prisma";

/** Keep Prisma from opening many sockets against Supabase session poolers. */
function prismaDatasourceUrl() {
  const raw = env.DATABASE_URL;
  if (/[?&]connection_limit=/.test(raw)) return raw;
  return raw.includes("?")
    ? `${raw}&connection_limit=1`
    : `${raw}?connection_limit=1`;
}

const createPrismaClient = () =>
  new PrismaClient({
    datasources: {
      db: { url: prismaDatasourceUrl() },
    },
    log:
      env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof createPrismaClient> | undefined;
};

export const db = globalForPrisma.prisma ?? createPrismaClient();

if (env.NODE_ENV !== "production") globalForPrisma.prisma = db;
