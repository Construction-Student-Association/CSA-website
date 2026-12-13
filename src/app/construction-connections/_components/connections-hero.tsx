import Image from "next/image";

import type { ReactNode } from "react";

import RegistrationStatusLines from "@/app/construction-connections/_components/registration-status-lines";

type RegistrationStatus = {
  studentOpen: boolean;
  employerOpen: boolean;
  studentOpensAt: Date | string | null;
  studentClosesAt: Date | string | null;
  employerOpensAt: Date | string | null;
  employerClosesAt: Date | string | null;
};

type Props = {
  eventName: string;
  eventDateLabel: string | null;
  registration: RegistrationStatus;
  children?: ReactNode;
};

export default function ConnectionsHero({
  eventName,
  eventDateLabel,
  registration,
  children,
}: Props) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/construction-connections-banner.jpg"
          alt="Students and employers meeting one-on-one at Construction Connections"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-[center_40%]"
        />
        <div className="absolute inset-0 bg-black/55" aria-hidden />
      </div>

      <div className="relative pt-[calc(clamp(2.5rem,7vw,4.5rem)+4.5rem)] pb-[clamp(2.5rem,7vw,4.5rem)]">
        <div className="wrap-6xl">
          <div className="max-w-3xl">
            <p className="font-head text-xs font-bold tracking-[0.12em] text-white/90 uppercase">
              Construction Connections
            </p>
            <h1 className="mt-3 font-head text-[clamp(2.25rem,6vw,3.75rem)] leading-[1.05] font-bold tracking-tight text-white">
              {eventName}
            </h1>
            {eventDateLabel && (
              <p className="mt-4 text-base leading-relaxed text-white/90">
                {eventDateLabel}
              </p>
            )}
          </div>

          <div className="mx-auto mt-8 max-w-md">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md">
              <p className="text-center font-head text-xs font-bold tracking-[0.1em] text-white/90 uppercase">
                Registration status
              </p>
              <RegistrationStatusLines {...registration} />
            </div>
          </div>

          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}