"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

import AdminGuard from "@/app/admin/_components/admin-guard";
import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, H3, Section } from "@/app/_components/ui";

type TabId = "general" | "construction-connections";

const TABS: { id: TabId; label: string }[] = [
  { id: "general", label: "General" },
  { id: "construction-connections", label: "Construction Connections" },
];

function AdminDashboard() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab") as TabId | null;
  const activeTab =
    TABS.find((t) => t.id === tabParam)?.id ?? "construction-connections";

  return (
    <>
      <PageHero title="Admin dashboard" />
      <Section className="max-w-6xl">
        <p className="mb-8 text-steel">
          CSA executive tools. Use the Construction Connections tab to manage
          students and employers for the annual event.
        </p>

        <div className="mb-6 flex flex-wrap gap-1 border-b border-csa-red">
          {TABS.map((tab) => (
            <Link
              key={tab.id}
              href={`/admin?tab=${tab.id}`}
              className={`rounded-t-lg border border-b-0 px-4 py-2 text-sm font-semibold ${
                activeTab === tab.id
                  ? "border-csa-red bg-white text-csa-red"
                  : "border-transparent bg-mist/60 text-steel hover:bg-mist"
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>

        {activeTab === "general" && (
          <Card>
            <H2>General</H2>
            <p className="mt-2 text-steel">
              Site-wide admin tools will appear here later.
            </p>
          </Card>
        )}

        {activeTab === "construction-connections" && (
          <ul className="grid gap-6 sm:grid-cols-2">
            <li>
              <Card>
                <H3>Students</H3>
                <p className="mt-2 text-sm text-steel">
                  View registered students, the master schedule plan, event
                  registration windows, and interview time slot templates.
                </p>
                <div className="mt-4">
                  <Button href="/admin/construction-connections/students">
                    Open
                  </Button>
                </div>
              </Card>
            </li>
            <li>
              <Card>
                <H3>Employers</H3>
                <p className="mt-2 text-sm text-steel">
                  Table inventory and tier pricing, employer registration
                  windows, approve or deny paid sponsors, and shared event-day
                  settings.
                </p>
                <div className="mt-4">
                  <Button href="/admin/construction-connections/employers">
                    Open
                  </Button>
                </div>
              </Card>
            </li>
          </ul>
        )}
      </Section>
    </>
  );
}

export default function AdminPage() {
  return (
    <AdminGuard>
      <Suspense
        fallback={
          <Section>
            <Card>Loading…</Card>
          </Section>
        }
      >
        <AdminDashboard />
      </Suspense>
    </AdminGuard>
  );
}