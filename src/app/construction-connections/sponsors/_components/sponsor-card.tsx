type SponsorshipTier = "SILVER" | "GOLD" | "PLATINUM";

type Props = {
  name: string;
  website: string;
  description: string;
  logoUrl: string;
  tier: SponsorshipTier;
};

const TIER_SHEEN: Record<SponsorshipTier, string> = {
  PLATINUM: "bg-[rgb(148_163_184/0.82)]",
  GOLD: "bg-[rgb(196_149_42/0.82)]",
  SILVER: "bg-[rgb(148_163_175/0.82)]",
};

const TIER_BORDER: Record<SponsorshipTier, string> = {
  PLATINUM: "border-slate-300/80",
  GOLD: "border-amber-300/70",
  SILVER: "border-slate-300/70",
};

export default function SponsorCard({
  name,
  website,
  description,
  logoUrl,
  tier,
}: Props) {
  return (
    <a
      href={website}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative block aspect-[3/2] overflow-hidden rounded-2xl border bg-white shadow-[0_8px_24px_rgb(16_43_66/0.06)] transition-[transform,box-shadow] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-csa-red can-hover:hover:-translate-y-0.5 can-hover:hover:shadow-[0_14px_32px_rgb(16_43_66/0.12)] ${TIER_BORDER[tier]}`}
      aria-label={`${name}. ${description}`}
    >
      {/* Edge-to-edge image; object-contain avoids cropping logo text near edges */}
      <div className="absolute inset-0 bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoUrl}
          alt=""
          className="h-full w-full object-contain object-center transition-opacity duration-300 ease-out group-focus-visible:opacity-15 can-hover:group-hover:opacity-15"
        />
      </div>

      <div
        className={`pointer-events-none absolute inset-0 ${TIER_SHEEN[tier]} opacity-0 transition-opacity duration-300 ease-out group-focus-visible:opacity-100 can-hover:group-hover:opacity-100`}
        aria-hidden
      />

      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-1.5 p-3.5 text-center opacity-0 transition-opacity duration-300 ease-out group-focus-visible:opacity-100 can-hover:group-hover:opacity-100 sm:gap-2 sm:p-4">
        <p className="shrink-0 font-head text-xs font-bold tracking-wide text-white uppercase drop-shadow">
          {name}
        </p>
        <p className="max-h-full overflow-hidden text-[0.8125rem] leading-[1.3] text-white/95 drop-shadow">
          {description}
        </p>
        <p className="shrink-0 text-[0.7rem] font-semibold tracking-wide text-white underline underline-offset-2">
          Visit website
        </p>
      </div>
    </a>
  );
}
