"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect, type ReactNode } from "react";

import { Card, Section } from "@/app/_components/ui";

export default function AdminGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/admin/login");
    }
    if (status === "authenticated" && session?.user?.role !== "ADMIN") {
      router.replace("/");
    }
  }, [status, session?.user?.role, router]);

  if (status === "loading") {
    return (
      <Section>
        <Card>Loading…</Card>
      </Section>
    );
  }

  if (status !== "authenticated" || session?.user?.role !== "ADMIN") {
    return null;
  }

  return children;
}