import type { ReactNode } from "react";

/** Keep employer portal HTML in sync with the current JS build after deploys. */
export const dynamic = "force-dynamic";

export default function EmployerPortalLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}