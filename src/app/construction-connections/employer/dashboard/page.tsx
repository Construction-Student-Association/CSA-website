"use client";

import { useState } from "react";

import Button from "@/app/_components/button";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, H3, Section } from "@/app/_components/ui";

const TIERS = [
  {
    value: "PLATINUM",
    label: "Platinum",
    price: "$2,000",
    tables: 2,
    benefits: [
      "2 tables at the event (2–4 reps)",
      "Full page ad on the website  ",
      "All student resumes",
    ],
  },
  {
    value: "GOLD",
    label: "Gold",
    price: "$1,000",
    tables: 1,
    benefits: [
      "1 table at the event (1–2 reps)",
      "Half page ad on the website",
      "All student resumes",
    ],
  },
  {
    value: "SILVER",
    label: "Silver",
    price: "$500",
    tables: 1,
    benefits: [
      "1 table at the event (1–2 reps)",
      "No website ad",
      "Only resumes from students who signed up with your company",
    ],
  },
] as const;

export default function EmployerDashboardPage() {
  const [tier, setTier] = useState("");
  const selected = TIERS.find((t) => t.value === tier);

  return (
    <>
      <PageHero title="Employer dashboard" />
      <Section className="flex flex-col gap-5">
        <Card>
          <H2>Employer dashboard</H2>
          <p className="mb-1">Welcome.</p>
          <p className="text-steel">
            Construction Connections 2027 · Tables remaining: <strong>45</strong> / 45
          </p>
        </Card>

        <Card>
          <H2>Sponsorship Level</H2>
          <ul className="mt-4 space-y-6">
            {TIERS.map((t) => (
              <li key={t.value}>
                <H3>
                  {t.label} — {t.price}
                </H3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-steel">
                  {t.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <div className="mt-8 max-w-md">
            <label className="flex flex-col gap-1">
              <span className="font-semibold text-steel-dark">Select Sponsorship</span>
              <span className="text-sm text-steel">
                Pick a level to continue.
              </span>
              <select
                className="mt-1 rounded border border-steel px-3 py-2"
                value={tier}
                onChange={(e) => setTier(e.target.value)}
              >
                <option value="">Select a level…</option>
                {TIERS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label} ({t.price}) — {t.tables} table{t.tables === 1 ? "" : "s"}
                  </option>
                ))}
              </select>
            </label>

            {selected && (
              <p className="mt-3 text-sm text-steel">
                This level includes <strong>{selected.tables}</strong> table
                {selected.tables === 1 ? "" : "s"}.
              </p>
            )}

            <div className="mt-4">
              <Button type="button" href="/construction-connections/employer/pay">
                Reserve tables / continue
              </Button>
            </div>
          </div>
        </Card>

        <Card>
          <H3>Resumes</H3>
          <p className="text-steel">
            After payment, employers can browse/download resumes here: Platinum and Gold see
            everyone; Silver sees only students who signed up with their company. Ads come later.
          </p>
        </Card>
      </Section>
    </>
  );
}