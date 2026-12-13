"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import SponsorCard from "@/app/construction-connections/sponsors/_components/sponsor-card";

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

export default function SponsorsTierCarousel({ tiers }: Props) {
  const [index, setIndex] = useState(0);
  const [loopUnlocked, setLoopUnlocked] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ x: number; active: boolean }>({ x: 0, active: false });

  const count = tiers.length;
  const atEnd = index === count - 1;

  useEffect(() => {
    if (atEnd && count > 0) setLoopUnlocked(true);
  }, [atEnd, count]);

  const goNext = useCallback(() => {
    if (count === 0) return;
    if (index < count - 1) {
      setIndex(index + 1);
      return;
    }
    if (loopUnlocked) setIndex(0);
  }, [count, index, loopUnlocked]);

  const goPrev = useCallback(() => {
    if (count === 0) return;
    if (index > 0) {
      setIndex(index - 1);
      return;
    }
    if (loopUnlocked) setIndex(count - 1);
  }, [count, index, loopUnlocked]);

  const canPrev = index > 0 || loopUnlocked;
  const canNext = index < count - 1 || loopUnlocked;

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  if (count === 0) return null;

  return (
    <div className="relative">
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-sm text-steel">
          {tiers[index]?.title}
          <span className="text-muted-light">
            {" "}
            · {index + 1} of {count}
          </span>
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous sponsor tier"
            disabled={!canPrev}
            onClick={goPrev}
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm transition-opacity disabled:cursor-not-allowed disabled:opacity-35"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next sponsor tier"
            disabled={!canNext}
            onClick={goNext}
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-line bg-white text-ink shadow-sm transition-opacity disabled:cursor-not-allowed disabled:opacity-35"
          >
            →
          </button>
        </div>
      </div>

      <div
        className="overflow-hidden rounded-2xl"
        onPointerDown={(e) => {
          dragRef.current = { x: e.clientX, active: true };
        }}
        onPointerUp={(e) => {
          if (!dragRef.current.active) return;
          const dx = e.clientX - dragRef.current.x;
          dragRef.current.active = false;
          if (Math.abs(dx) < 48) return;
          if (dx < 0) goNext();
          else goPrev();
        }}
        onPointerLeave={() => {
          dragRef.current.active = false;
        }}
      >
        <div
          ref={trackRef}
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {tiers.map((group) => (
            <section
              key={group.tier}
              className="w-full flex-none px-0.5"
              aria-labelledby={`tier-${group.tier}`}
            >
              <header className="mb-5 border-b border-line pb-3">
                <h2
                  id={`tier-${group.tier}`}
                  className="font-head text-[clamp(1.35rem,3vw,1.85rem)] font-bold tracking-tight text-ink"
                >
                  {group.title}
                </h2>
              </header>
              <div className="max-h-[min(70vh,42rem)] overflow-y-auto pr-1">
                <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.sponsors.map((sponsor) => (
                    <li key={sponsor.id}>
                      <SponsorCard
                        name={sponsor.name}
                        website={sponsor.website}
                        description={sponsor.description}
                        logoUrl={sponsor.logoUrl}
                        tier={group.tier}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
      </div>

      {!loopUnlocked && atEnd && (
        <p className="mt-3 text-center text-sm text-muted-light">
          You&apos;ve seen all tiers — use the arrows to loop through sponsors.
        </p>
      )}
    </div>
  );
}