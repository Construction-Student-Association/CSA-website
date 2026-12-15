"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import Button from "@/app/_components/button";
import DashboardReturnButton from "@/app/_components/dashboard-return-button";
import { navGroups, type NavLink } from "@/app/_data/site";

type AuthNavButtonProps = { size?: "sm" | "md" };

function roleLabel(role: string | undefined) {
  if (role === "EMPLOYER") return "employer";
  if (role === "STUDENT") return "student";
  if (role === "ADMIN") return "admin";
  return "user";
}

function logoutToHome() {
  void signOut({ redirect: false }).then(() => {
    window.location.assign("/");
  });
}

function AuthNavButton({ size = "md" }: AuthNavButtonProps) {
  const { data: session, status } = useSession();

  if (status === "authenticated" && session?.user) {
    const who = session.user.name?.trim();
    const kind = roleLabel(session.user.role);

    if (!who) {
      return (
        <Button
          type="button"
          size={size}
          onClick={logoutToHome}
        >
          Log out
        </Button>
      );
    }

    return (
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="max-w-[16rem] text-left text-[0.8rem] leading-snug text-steel sm:max-w-[20rem] sm:text-[0.85rem]">
          Logged in as:{" "}
          <span className="font-semibold text-ink">{who}</span>{" "}
          <span className="text-muted-light">({kind})</span>
        </p>
        <Button
          type="button"
          size={size}
          onClick={logoutToHome}
        >
          Log out
        </Button>
      </div>
    );
  }

  return (
    <Button href="/login" size={size}>
      Login
    </Button>
  );
}

const isActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

/** Registration shares the /construction-connections prefix with Sponsors. */
const isChildActive = (pathname: string, href: string) => {
  if (href === "/construction-connections") {
    return (
      pathname === "/construction-connections" ||
      (pathname.startsWith("/construction-connections/") &&
        !pathname.startsWith("/construction-connections/sponsors"))
    );
  }
  return isActive(pathname, href);
};

const tap = "[-webkit-tap-highlight-color:transparent]";

const topLink =
  `relative inline-flex cursor-pointer items-center gap-[0.35rem] rounded-full px-[0.8rem] py-[0.55rem] text-[0.95rem] leading-[1.2] font-semibold whitespace-nowrap ${tap} ` +
  "[transition:background-color_200ms_ease-out,color_200ms_ease-out,scale_120ms_var(--ease-snap)] active:scale-97 active:duration-80 motion-reduce:active:scale-100";
const topLinkState = (active: boolean) => (active ? "bg-csa-red/10 text-csa-red-dark" : "hover:bg-bp/7");

// The site navbar: a frosted capsule floating over the top of each page.
export default function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // mobile panel
  const [sub, setSub] = useState<number | null>(null); // index of the open desktop dropdown
  const [lastPath, setLastPath] = useState(pathname);
  const ref = useRef<HTMLElement>(null);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setSub(null);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setSub(null);
      }
    };
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setSub(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  const groupActive = (children: NavLink[]) => children.some((c) => isActive(pathname, c.href));

  return (
    <header
      ref={ref}
      className="pointer-events-none sticky top-0 z-50 -mb-18 px-gutter pt-3 text-ink"
    >
      <div className="relative mx-auto flex w-full max-w-[calc(72rem+9.5rem)] items-center gap-3">
      <div className="relative min-w-0 flex-1">
      <div className="pointer-events-auto relative mx-auto flex min-h-15 w-full max-w-6xl items-center gap-5 rounded-full bg-white/86 py-[0.35rem] pr-[0.4rem] pl-5 shadow-[0_12px_32px_rgb(16_43_66/0.2),0_0_0_1px_rgb(16_43_66/0.06)] backdrop-blur-[18px] backdrop-saturate-180 reduce-transparency:bg-white reduce-transparency:backdrop-filter-none">
        <Link
          href="/"
          className="flex flex-none items-center gap-[0.6rem] text-ink"
          aria-label="UC Construction Student Association, home"
        >
          <span className="font-head text-[2rem] leading-none font-bold tracking-[-0.02em] text-csa-red" aria-hidden="true">
            CSA
          </span>
          <span className="border-l border-line pl-[0.6rem] font-head text-[0.68rem] leading-[1.15] font-semibold tracking-[0.08em] text-steel uppercase">
            Construction
            <br />
            Student
            <br />
            Association
          </span>
        </Link>

        <nav className="ml-4 hidden nav:block" aria-label="Primary">
          <ul className="flex items-center gap-[0.15rem]">
            {navGroups.map((g, i) =>
              "children" in g ? (
                <li
                  key={g.label}
                  className="group/item relative can-hover:after:absolute can-hover:after:inset-x-0 can-hover:after:top-full can-hover:after:h-[0.6rem]"
                >
                  <div
                    className={`${topLink} ${topLinkState(
                      groupActive(g.children) ||
                        (!!g.href && isActive(pathname, g.href)),
                    )}`}
                  >
                    {g.href ? (
                      <Link href={g.href} className="inline-flex items-center">
                        {g.label}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        aria-expanded={sub === i}
                        aria-controls={`nb-sub-${i}`}
                        onClick={() => setSub((s) => (s === i ? null : i))}
                      >
                        {g.label}
                      </button>
                    )}
                    <button
                      type="button"
                      className="inline-grid place-items-center"
                      aria-expanded={sub === i}
                      aria-controls={`nb-sub-${i}`}
                      aria-label={`${g.label} menu`}
                      onClick={() => setSub((s) => (s === i ? null : i))}
                    >
                      <svg
                        className={`size-3 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8] transition-transform duration-120 ease-snap ${sub === i ? "rotate-180" : ""}`}
                        viewBox="0 0 12 12"
                        aria-hidden="true"
                      >
                        <path d="M2.5 4.5 6 8l3.5-3.5" />
                      </svg>
                    </button>
                  </div>
                  {/* Dropdowns grow out of the item that opened them */}
                  <ul
                    id={`nb-sub-${i}`}
                    className={`absolute top-[calc(100%+0.9rem)] left-0 min-w-60 origin-top-left rounded-[18px] bg-white p-[0.4rem] shadow-[0_16px_40px_rgb(16_43_66/0.18),0_0_0_1px_rgb(16_43_66/0.06)] [transition-duration:120ms,120ms,120ms,0s] [transition-property:opacity,translate,scale,visibility] [transition-timing-function:ease-out,var(--ease-snap),var(--ease-snap),linear] group-hover/item:visible group-hover/item:translate-y-0 group-hover/item:scale-100 group-hover/item:opacity-100 group-hover/item:[transition-delay:0s] motion-reduce:translate-none motion-reduce:scale-none ${
                      sub === i
                        ? "visible translate-y-0 scale-100 opacity-100 [transition-delay:0s]"
                        : "invisible -translate-y-1 scale-98 opacity-0 [transition-delay:0s,0s,0s,120ms]"
                    }`}
                  >
                    {g.children.map((c) => (
                      <li key={`${c.label}-${c.href}`}>
                        <Link
                          href={c.href}
                          className={`block rounded-lg px-3 py-[0.6rem] font-medium whitespace-nowrap transition-colors duration-200 ease-out hover:bg-bp/7 ${tap} ${
                            isChildActive(pathname, c.href)
                              ? "text-csa-red-dark"
                              : ""
                          }`}
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={g.href} className="relative">
                  <Link href={g.href} className={`${topLink} ${topLinkState(isActive(pathname, g.href))}`}>
                    {g.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="ml-auto hidden items-center gap-[1.1rem] nav:flex">
          <AuthNavButton size="sm" />
        </div>

        <button
          type="button"
          className={`ml-auto inline-grid size-11 cursor-pointer place-items-center rounded-xl ${tap} [transition:scale_120ms_var(--ease-snap),background-color_200ms_ease-out] active:scale-92 active:duration-80 motion-reduce:active:scale-100 nav:hidden`}
          aria-expanded={open}
          aria-controls="nb-panel"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative h-4 w-[22px]" aria-hidden="true">
            {[
              open ? "top-0 translate-y-[7px] rotate-45" : "top-0",
              open ? "top-[7px] opacity-0" : "top-[7px]",
              open ? "top-[14px] -translate-y-[7px] -rotate-45" : "top-[14px]",
            ].map((pos, i) => (
              <span
                key={i}
                className={`absolute left-0 h-0.5 w-full rounded-[2px] bg-current [transition:translate_160ms_var(--ease-snap),rotate_160ms_var(--ease-snap),opacity_120ms_ease-out] ${pos}`}
              />
            ))}
          </span>
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      <div
        id="nb-panel"
        className="pointer-events-auto absolute inset-x-0 top-[calc(100%+0.5rem)] max-h-[calc(100dvh-6rem)] animate-panel-in overflow-auto rounded-3xl bg-white px-gutter pt-3 pb-6 shadow-[0_18px_44px_rgb(16_43_66/0.24)] motion-reduce:animate-none nav:hidden"
        hidden={!open}
      >
        <nav aria-label="Primary (mobile)">
          {navGroups.map((g) =>
            "children" in g ? (
              <div key={g.label} className="border-b border-[#e2e7ea] pt-[0.85rem] pb-[0.6rem]">
                {g.href ? (
                  <Link
                    href={g.href}
                    className={`mb-1 block text-[0.85rem] font-semibold ${
                      isActive(pathname, g.href)
                        ? "text-csa-red-dark"
                        : "text-muted-light"
                    }`}
                  >
                    {g.label}
                  </Link>
                ) : (
                  <p className="mb-1 text-[0.85rem] font-semibold text-muted-light">
                    {g.label}
                  </p>
                )}
                <ul className="columns-2 gap-x-4">
                  {g.children.map((c) => (
                    <li key={`${c.label}-${c.href}`} className="break-inside-avoid">
                      <Link
                        href={c.href}
                        className={`block py-2 text-[1.02rem] font-medium ${
                          isChildActive(pathname, c.href)
                            ? "text-csa-red-dark"
                            : ""
                        }`}
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <Link
                key={g.href}
                href={g.href}
                className={`block border-b border-[#e2e7ea] py-[0.85rem] text-[1.15rem] font-semibold ${isActive(pathname, g.href) ? "text-csa-red-dark" : ""}`}
              >
                {g.label}
              </Link>
            ),
          )}
        </nav>
        <div className="mt-5 flex flex-wrap gap-3">
          <AuthNavButton />
          <DashboardReturnButton />
        </div>
      </div>
      </div>
      <div className="hidden flex-none nav:block">
        <DashboardReturnButton />
      </div>
      </div>
    </header>
  );
}