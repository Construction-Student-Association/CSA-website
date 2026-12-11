import { auth } from "@/server/auth";

/** Dev admin login: any UC ID + password → ADMIN session (replace with DB-backed exec accounts). */
export function isAdminDevLoginEnabled() {
  if (process.env.ADMIN_DEV_LOGIN === "false") return false;
  return (
    process.env.ADMIN_DEV_LOGIN === "true" ||
    process.env.NODE_ENV === "development"
  );
}

export async function requireAdminSession() {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    return null;
  }
  return session;
}