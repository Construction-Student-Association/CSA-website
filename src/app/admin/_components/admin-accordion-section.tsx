"use client";

import type { ReactNode } from "react";

export default function AdminAccordionSection({
  id,
  title,
  openId,
  onOpenIdChange,
  children,
}: {
  id: string;
  title: string;
  openId: string | null;
  onOpenIdChange: (id: string | null) => void;
  children: ReactNode;
}) {
  const open = openId === id;

  return (
    <div className="rounded-2xl border border-line bg-white p-6">
      <button
        type="button"
        className="flex w-full cursor-pointer items-center justify-between gap-2 text-left font-head text-lg font-bold text-steel-dark"
        aria-expanded={open}
        onClick={() => onOpenIdChange(open ? null : id)}
      >
        {title}
        <span className="text-steel" aria-hidden>
          {open ? "▾" : "▸"}
        </span>
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  );
}