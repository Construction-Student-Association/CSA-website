import type { Metadata } from "next";

import SponsorsPageContent from "@/app/construction-connections/sponsors/_components/sponsors-page";
import { api } from "@/trpc/server";

export const metadata: Metadata = {
  title: "Sponsors · Construction Connections",
};

export const dynamic = "force-dynamic";

export default async function ConstructionConnectionsSponsorsPage() {
  const data = await api.cc.publicSponsors();

  return <SponsorsPageContent tiers={data.tiers} />;
}
