"use client";

import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";

import Button from "@/app/_components/button";

function dashboardHref(role: string | undefined) {
  if (role === "STUDENT") return "/construction-connections/student/schedule";
  if (role === "EMPLOYER") return "/construction-connections/employer/dashboard";
  if (role === "ADMIN") return "/admin";
  return null;
}

export default function DashboardReturnButton() {
  const pathname = usePathname();
  const { data: session, status } = useSession();

  if (status !== "authenticated" || !session?.user) return null;

  const href = dashboardHref(session.user.role);
  if (!href) return null;

  // Hide when already on that dashboard (or nested under it).
  if (pathname === href || pathname.startsWith(`${href}/`)) return null;

  return (
    <div className="pointer-events-auto">
      <Button href={href} size="sm" variant="solid">
        Back to dashboard
      </Button>
    </div>
  );
}
