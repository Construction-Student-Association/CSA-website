"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { OfficerMember, OfficerRole } from "@/app/_data/officers";
import { textLink } from "@/app/_components/ui";

function LinkedInMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      />
    </svg>
  );
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function MemberPanel({ member }: { member: OfficerMember }) {
  return (
    <div className="border-line bg-mist flex gap-3 rounded-xl border p-4">
      {member.photo ? (
        <span className="border-line relative size-16 flex-none overflow-hidden rounded-full border bg-white">
          <Image
            src={encodeURI(member.photo)}
            alt={member.name}
            fill
            sizes="64px"
            className="object-cover object-[center_18%]"
          />
        </span>
      ) : (
        <span
          className="text-steel-dark border-line font-head grid size-16 flex-none place-items-center rounded-full border bg-white text-sm font-bold"
          aria-hidden="true"
        >
          {initials(member.name)}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="text-ink text-sm font-semibold">{member.name}</p>
        {member.email && (
          <a
            href={`mailto:${member.email}`}
            className={`${textLink} mt-0.5 block text-xs break-all`}
          >
            {member.email}
          </a>
        )}
        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0a66c2] no-underline hover:underline"
          >
            <LinkedInMark className="size-4" />
            LinkedIn
            <span className="sr-only"> profile for {member.name}</span>
          </a>
        )}
      </div>
    </div>
  );
}

function OfficerCard({ role }: { role: OfficerRole }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <article className="border-line hover:border-csa-red/40 scroll-mt-24 rounded-2xl border bg-white p-6 shadow-[0_1px_2px_rgb(20_30_36/0.04)] [transition:border-color_200ms_ease-out,box-shadow_200ms_ease-out] hover:shadow-[0_8px_24px_rgb(20_30_36/0.08)]">
      <h3 className="font-head text-steel-dark text-[1.35rem] leading-[1.1] font-bold">
        {role.role}
      </h3>
      <p className="text-muted mt-2 text-[0.95rem] leading-[1.55]">
        {role.description}
      </p>
      {role.members.length > 0 && (
        <button
          type="button"
          className="text-steel hover:bg-mist hover:text-csa-red-dark mt-4 inline-flex w-fit cursor-pointer items-center gap-1 rounded-md px-2 py-1.5 text-sm font-semibold [-webkit-tap-highlight-color:transparent] [transition:background-color_200ms_ease-out,color_200ms_ease-out]"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Hide members" : "View members"}
          <svg
            className={`size-4 fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round] [transition:rotate_160ms_var(--ease-snap)] motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
            viewBox="0 0 12 12"
            aria-hidden="true"
          >
            <path d="M2.5 4.5 6 8l3.5-3.5" />
          </svg>
        </button>
      )}

      {open && role.members.length > 0 && (
        <div id={panelId} className="border-line mt-4 grid gap-3 border-t pt-4">
          {role.members.map((member) => (
            <MemberPanel
              key={`${role.role}-${member.email ?? member.name}`}
              member={member}
            />
          ))}
        </div>
      )}
    </article>
  );
}

export default function OfficerCards({ roles }: { roles: OfficerRole[] }) {
  return (
    <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {roles.map((role) => (
        <OfficerCard key={role.role} role={role} />
      ))}
    </div>
  );
}
