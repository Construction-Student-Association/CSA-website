import { site } from "@/app/_data/site";

type PageHeroProps = {
  title: string;
  subtitle?: string | null;
  /** When set (e.g. company logo URL), replaces the default grid background. */
  backgroundSrc?: string | null;
};

// Set the page's <title> with `export const metadata` in the page itself.
export default function PageHero({
  title,
  subtitle = site.org,
  backgroundSrc = null,
}: PageHeroProps) {
  const hasLogo = Boolean(backgroundSrc);

  return (
    <section
      className={`relative overflow-hidden pt-[calc(clamp(2.5rem,7vw,4.5rem)+4.5rem)] pb-[clamp(2.5rem,7vw,4.5rem)] text-center text-white ${
        hasLogo ? "" : "bg-hero-grid"
      }`}
    >
      {hasLogo && (
        <div className="absolute inset-0 bg-[#3d505b]" aria-hidden>
          {/* Client-loaded so employer session cookies work for pending logos */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={backgroundSrc!}
            alt=""
            className="absolute inset-0 h-full w-full object-contain object-center"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
      )}

      <div className="relative wrap-6xl">
        <h1 className="mb-[0.25em] font-head text-[clamp(2.25rem,6vw,4rem)] leading-[1.1] font-bold tracking-[-0.01em] text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto max-w-[36rem] font-head text-[clamp(1.05rem,2.5vw,1.35rem)] leading-[1.3] font-medium tracking-[0.04em] text-white/90">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
