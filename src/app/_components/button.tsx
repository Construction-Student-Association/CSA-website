import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "ghost" | "light";
type Size = "md" | "sm";

const base =
  "inline-flex items-center justify-center rounded-full border-2 font-head font-semibold leading-none uppercase no-underline cursor-pointer touch-manipulation [-webkit-tap-highlight-color:transparent] " +
  "[transition:scale_120ms_var(--ease-snap),background-color_200ms_ease-out,border-color_200ms_ease-out,color_200ms_ease-out] active:scale-97 active:duration-80 " +
  "motion-reduce:[transition:background-color_150ms_ease,border-color_150ms_ease,color_150ms_ease] motion-reduce:active:scale-100";

const variants: Record<Variant, string> = {
  solid: "bg-csa-red text-white border-transparent hover:bg-csa-red-dark",
  ghost: "bg-transparent text-steel-dark border-steel hover:bg-steel hover:text-white",
  light: "bg-transparent text-white border-white/85 hover:bg-white/16 focus-visible:outline-white",
};

const sizes: Record<Size, string> = {
  md: "px-7 py-[1.1rem] text-sm tracking-[0.3em]",
  sm: "px-[1.2rem] py-[0.8rem] text-[0.78rem] tracking-[0.22em]",
};

type SharedProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  /** When true, disables the control and shows loadingLabel (default: Loading…). */
  loading?: boolean;
  loadingLabel?: string;
  /** Next.js `<Link>` only (internal `href`). */
  prefetch?: boolean;
};

type ButtonProps = SharedProps &
  (
    | ({ href: string } & Omit<
        ComponentProps<"a">,
        "href" | "className" | "children"
      >)
    | ({ href?: undefined } & Omit<
        ComponentProps<"button">,
        "className" | "children"
      >)
  );

// One button for the whole site. Internal paths go through next/link, http(s) links open in a new tab.
export default function Button({
  variant = "solid",
  size = "md",
  className = "",
  children,
  href,
  loading = false,
  loadingLabel = "Loading…",
  prefetch,
  ...rest
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`.trim();
  const label = loading ? loadingLabel : children;

  if (href !== undefined) {
    const anchorProps = rest as Omit<
      ComponentProps<"a">,
      "href" | "className" | "children"
    >;
    if (loading) {
      return (
        <span className={`${cls} pointer-events-none opacity-60`} aria-busy>
          {label}
        </span>
      );
    }
    if (href.startsWith("/")) {
      return (
        <Link
          className={cls}
          href={href}
          prefetch={prefetch}
          {...anchorProps}
        >
          {label}
        </Link>
      );
    }
    const external = /^https?:/.test(href);
    return (
      <a
        className={cls}
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...anchorProps}
      >
        {label}
      </a>
    );
  }

  const buttonProps = rest as Omit<
    ComponentProps<"button">,
    "className" | "children"
  >;
  return (
    <button
      className={cls}
      type="button"
      {...buttonProps}
      disabled={loading || buttonProps.disabled}
      aria-busy={loading || undefined}
    >
      {label}
    </button>
  );
}
