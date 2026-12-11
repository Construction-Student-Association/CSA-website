import type { SponsorshipTier } from "../../../generated/prisma";

export const HOLD_MINUTES = 15;
export const DEFAULT_TOTAL_TABLES = 45;
export const EVENT_NAME = "Construction Connections 2027";

export const TIER_CONFIG: Record<
  SponsorshipTier,
  {
    label: string;
    priceCents: number;
    tables: number;
    benefits: string[];
  }
> = {
  PLATINUM: {
    label: "Platinum",
    priceCents: 200_000, // $2,000 — filler
    tables: 2,
    benefits: [
      "Full Page Feature on Website",
      "2 Tables at Event",
      "All student resumes",
    ],
  },
  GOLD: {
    label: "Gold",
    priceCents: 100_000, // $1,000 — filler
    tables: 1,
    benefits: [
      "Half Page Feature on Website",
      "1 Table at Event",
      "All student resumes",
    ],
  },
  SILVER: {
    label: "Silver",
    priceCents: 50_000, // $500 — filler
    tables: 1,
    benefits: [
      "1 Table at Event",
      "Resumes only for students scheduled with table",
    ],
  },
};

export function formatUsd(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(cents / 100);
}