import type { ReactNode } from "react";

/** Keep student portal HTML in sync with the current JS build after deploys. */
export const dynamic = "force-dynamic";

export default function StudentPortalLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}