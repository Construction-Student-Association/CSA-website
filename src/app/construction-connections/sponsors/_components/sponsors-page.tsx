import Image from "next/image";

import SponsorsTierCarousel from "@/app/construction-connections/sponsors/_components/sponsors-tier-carousel";

type SponsorshipTier = "SILVER" | "GOLD" | "PLATINUM";

type Sponsor = {
  id: string;
  name: string;
  website: string;
  description: string;
  logoUrl: string;
};

type TierGroup = {
  tier: SponsorshipTier;
  title: string;
  sponsors: Sponsor[];
};

type Props = {
  tiers: TierGroup[];
};

export default function SponsorsPageContent({ tiers }: Props) {
  return (
    <div className="relative overflow-hidden bg-mist">
      <div
        className="pointer-events-none absolute inset-0 bg-blueprint opacity-[0.07]"
        aria-hidden
      />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/construction-connections-sponsors-banner.jpg"
            alt="Student and employer shaking hands at a Construction Connections table"
            fill
            priority
            sizes="100vw"
            quality={90}
            className="object-cover object-[38%_35%]"
          />
          <div className="absolute inset-0 bg-black/30" aria-hidden />
          <div className="absolute inset-0 bg-[rgb(69_87_98/0.45)]" aria-hidden />
        </div>

        <div className="relative pt-[calc(clamp(2.5rem,7vw,4.5rem)+4.5rem)] pb-[clamp(2rem,5vw,2.75rem)]">
          <div className="wrap-6xl">
            <div className="max-w-3xl">
              <p className="font-head text-xs font-bold tracking-[0.12em] text-white/90 uppercase">
                Construction Connections
              </p>
              <h1 className="mt-3 font-head text-[clamp(2.25rem,6vw,3.75rem)] leading-[1.05] font-bold tracking-tight text-white">
                Sponsors
              </h1>
            </div>
          </div>
        </div>
      </section>

      <div className="relative border-b border-line bg-white/90 py-8">
        <p className="wrap-6xl text-center font-head text-[clamp(1.25rem,3vw,1.85rem)] leading-snug font-bold tracking-tight text-csa-red">
          Thank you to our companies supporting Construction Connections!
        </p>
      </div>

      <div className="relative wrap-6xl py-[clamp(2.5rem,6vw,4rem)]">
        {tiers.length === 0 ? (
          <p className="mx-auto max-w-xl text-center text-steel">
            Sponsor logos will appear here as companies are confirmed for this
            event.
          </p>
        ) : (
          <SponsorsTierCarousel tiers={tiers} />
        )}
      </div>
    </div>
  );
}