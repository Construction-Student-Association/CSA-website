import Link from "next/link";
import type { ReactNode } from "react";

// Shared building blocks for the inner pages (the home page has its own look).

export const cardGrid = "grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-5";
export const twoColumns = "grid grid-cols-[repeat(auto-fit,minmax(min(100%,22rem),1fr))] items-start gap-5";
export const textLink = "text-csa-red-dark underline";

export function Section({
  mist = false,
  className = "",
  children,
}: {
  mist?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={`py-[clamp(2.5rem,6vw,4.5rem)] ${mist ? "bg-mist" : ""}`}>
      <div className={`wrap-6xl ${className}`}>{children}</div>
    </section>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-[0.5em] font-head text-[clamp(1.6rem,3.5vw,2.25rem)] leading-[1.1] font-bold text-steel-dark">
      {children}
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="mb-[0.5em] font-head text-[1.35rem] leading-[1.1] font-bold text-steel-dark">{children}</h3>;
}

const card = "block rounded-2xl border border-line bg-white p-6 [&_h2]:mb-[0.4em] [&_h3]:mb-[0.4em]";

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`${card} ${className}`.trim()}>{children}</div>;
}

export function LinkCard({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={`${card} [-webkit-tap-highlight-color:transparent] [transition:scale_120ms_var(--ease-snap),border-color_200ms_ease-out,box-shadow_200ms_ease-out] hover:border-csa-red hover:shadow-[0_8px_24px_rgb(20_30_36/0.08)] active:scale-[0.985] active:duration-80 motion-reduce:active:scale-100`}
    >
      {children}
    </Link>
  );
}

export function Checklist({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mb-5">
      {items.map((item, i) => (
        <li
          key={i}
          className="relative mb-[0.6rem] pl-[1.4rem] before:absolute before:top-[0.6em] before:left-0 before:size-2 before:bg-csa-red"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
