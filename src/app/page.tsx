import Link from "next/link";
import type { SVGProps } from "react";
import Button from "@/components/button";
import { competitions } from "@/data/competitions";
import { site } from "@/data/site";
import { sponsorCount, tiers, type TierKey } from "@/data/sponsors";

const ways = [
  {
    title: "Compete",
    body: "Five student competitions a season, from an 18-hour commercial proposal in Chicago to a semester-long housing development for NAHB.",
    links: [{ label: "See the competitions", href: "/competitions" }],
  },
  {
    title: "Meet employers",
    body: `Construction Connections puts members in front of ${sponsorCount} sponsoring firms, from general contractors to structural engineers.`,
    links: [{ label: "Explore Construction Connections", href: "/construction-connections" }],
  },
  {
    title: "Give back",
    body: "Three or four volunteer days a year, plus CANstruction, where students build alongside industry professionals for a good cause.",
    links: [
      { label: "Community service", href: "/community-service" },
      { label: "CANstruction", href: "/canstruction" },
    ],
  },
  {
    title: "Find your people",
    body: "SWIC supports women in construction through college and beyond. Sigma Lambda Chi honors the top students in the major.",
    links: [
      { label: "SWIC", href: "/swic" },
      { label: "Sigma Lambda Chi", href: "/sigma-lambda-chi" },
    ],
  },
];

// Wider cells for the longer values so they don't break mid-phrase.
const titleBlock = [
  { label: "Organization", value: "Construction Student Association, University of Cincinnati", className: "col-span-full" },
  { label: "Meets", value: "Thursdays, 6–7 pm", className: "border-t" },
  { label: "Office", value: "Rhodes Hall 445", className: "border-t border-l" },
  { label: "Founded", value: "1991", className: "border-t xs:border-l" },
  { label: "Dues", value: "None", className: "border-t border-l" },
];

// Name size = tier.
const tierNames: Record<TierKey, string> = {
  platinum: "gap-x-[1.6rem] gap-y-[0.3rem] font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.05] text-ink",
  gold: "gap-x-5 gap-y-1 font-display text-[clamp(1.3rem,2.2vw,1.6rem)] font-semibold leading-[1.25] text-[#2c3a45]",
  silver: "gap-x-[1.1rem] gap-y-[0.2rem] text-base leading-[1.5] text-muted",
};

const display =
  "mb-3 font-display text-[clamp(2.5rem,6vw,4.25rem)] font-extrabold leading-[0.95] tracking-[-0.005em] text-ink";
const lede = "max-w-[38rem] text-[1.1rem] leading-[1.6] text-muted";
const section = "py-[clamp(4rem,9vw,7rem)]";

function DrawLine({ delay, className = "", ...props }: { delay: number } & SVGProps<SVGLineElement>) {
  return (
    <line
      className={`animate-frame-draw [stroke-dasharray:1] [stroke-dashoffset:1] motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0] ${className}`}
      style={{ animationDelay: `${delay + 250}ms` }}
      pathLength={1}
      {...props}
    />
  );
}

function FrameDrawing() {
  // A steel-frame elevation that draws itself once on load: columns, then beams, then bracing, then dimensions.
  const cols = [60, 180, 300, 420];
  const floors = [280, 190, 100];
  return (
    <svg
      className="h-auto w-full overflow-visible fill-none stroke-line-blue [stroke-linecap:square]"
      viewBox="0 0 480 410"
      aria-hidden="true"
      focusable="false"
    >
      {/* center-line dash, as on a structural grid */}
      <g className="stroke-1 opacity-45 [stroke-dasharray:10_6_2_6]">
        {cols.map((x) => (
          <line key={x} x1={x} y1="42" x2={x} y2="372" />
        ))}
      </g>
      <g>
        {cols.map((x, i) => (
          <g key={x}>
            <circle className="stroke-[1.5]" cx={x} cy="24" r="14" />
            <text
              className="fill-line-blue stroke-none font-display text-[14px] font-semibold"
              textAnchor="middle"
              x={x}
              y="29"
            >
              {"ABCD"[i]}
            </text>
          </g>
        ))}
      </g>

      <g className="stroke-white stroke-4">
        {cols.map((x, i) => (
          <DrawLine key={x} delay={i * 90} x1={x} y1="360" x2={x} y2="100" />
        ))}
        {floors.map((y, i) => (
          <DrawLine key={y} delay={480 + i * 140} x1="60" y1={y} x2="420" y2={y} />
        ))}
        <DrawLine className="stroke-line-blue stroke-2" delay={980} x1="180" y1="360" x2="300" y2="280" />
        <DrawLine className="stroke-line-blue stroke-2" delay={1040} x1="300" y1="360" x2="180" y2="280" />
        <DrawLine className="stroke-line-blue stroke-2" delay={1100} x1="180" y1="280" x2="300" y2="190" />
        <DrawLine className="stroke-line-blue stroke-2" delay={1160} x1="300" y1="280" x2="180" y2="190" />
      </g>

      <g className="stroke-[1.25] opacity-70">
        <line x1="24" y1="360" x2="456" y2="360" />
        {Array.from({ length: 22 }, (_, i) => (
          <line key={i} x1={30 + i * 20} y1="360" x2={20 + i * 20} y2="372" />
        ))}
      </g>

      <g className="stroke-[1.25]">
        <DrawLine delay={1380} x1="60" y1="394" x2="420" y2="394" />
        {cols.map((x) => (
          <line key={x} x1={x - 5} y1="399" x2={x + 5} y2="389" />
        ))}
        <DrawLine delay={1460} x1="456" y1="100" x2="456" y2="360" />
        {[100, 190, 280, 360].map((y) => (
          <line key={y} x1="451" y1={y + 5} x2="461" y2={y - 5} />
        ))}
      </g>
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <section className="bg-blueprint relative overflow-hidden pt-18 text-white">
        <div className="wrap grid gap-10 pt-[clamp(3rem,8vw,6rem)] pb-[clamp(3rem,7vw,5rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
          <div>
            <h1 className="font-display text-[clamp(4.25rem,13vw,10rem)] leading-[0.84] font-extrabold tracking-[-0.01em] text-balance text-white">
              Building future builders.
            </h1>
            <p className="mt-7 max-w-[32rem] text-[clamp(1.05rem,1.6vw,1.2rem)] leading-[1.55] text-[#d3e3f1]">
              The Construction Student Association brings UC students together with competitions, employers and each
              other. It’s free to join and open to every student.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/about" className="focus-visible:outline-white">
                Join CSA
              </Button>
              <Button href="#what" variant="light">
                See what we do
              </Button>
            </div>
          </div>

          <div className="grid w-full max-w-[34rem] gap-5 justify-self-center">
            <FrameDrawing />
            {/* The title block, as in the corner of a construction drawing */}
            <dl className="grid grid-cols-2 border-[1.5px] border-line-blue bg-bp-deep/72 xs:grid-cols-[minmax(0,1.45fr)_minmax(0,1.25fr)_minmax(0,0.8fr)_minmax(0,0.7fr)]">
              {titleBlock.map((item) => (
                <div key={item.label} className={`border-line-blue/45 px-[0.9rem] pt-[0.65rem] pb-3 ${item.className}`}>
                  <dt className="text-xs leading-[1.2] text-line-blue">{item.label}</dt>
                  <dd className="mt-[0.2rem] text-[0.98rem] leading-[1.3] font-semibold text-balance text-white">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section
        id="what"
        className={`${section} scroll-mt-4 bg-white focus:outline-none`}
        aria-labelledby="ways-title"
        tabIndex={-1}
      >
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          {/* top-24 clears the floating navbar */}
          <div className="lg:top-24 lg:self-start lg:motion-safe:sticky">
            <h2 id="ways-title" className={display}>
              What members do
            </h2>
            <p className={lede}>
              Most members study construction management, civil engineering or architectural engineering, but anyone
              curious about the industry is welcome.
            </p>
          </div>
          <ul className="border-t-3 border-ink">
            {ways.map((w) => (
              <li
                key={w.title}
                className="grid gap-x-8 gap-y-2 border-b border-rule pt-7 pb-[1.9rem] sm:grid-cols-[11rem_minmax(0,1fr)]"
              >
                <h3 className="font-display text-[2rem] leading-none font-extrabold text-csa-red">{w.title}</h3>
                <p className="max-w-[38rem] text-[1.05rem] leading-[1.6] sm:col-start-2">{w.body}</p>
                <p className="mt-[0.4rem] flex max-w-[38rem] flex-wrap gap-x-[1.4rem] gap-y-[0.35rem] text-[1.05rem] leading-[1.6] sm:col-start-2">
                  {w.links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="font-semibold text-ink underline decoration-csa-red decoration-2 underline-offset-[0.3em] transition-colors duration-200 ease-out hover:text-csa-red"
                    >
                      {l.label}
                    </Link>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${section} bg-concrete`} aria-labelledby="season-title">
        <div className="wrap">
          <h2 id="season-title" className={display}>
            The competition season
          </h2>
          <p className={lede}>
            Teams travel from October through March. Newer students usually start with New Builders, held right here on
            campus.
          </p>
          <ol className="mt-11 grid lg:grid-cols-5 lg:gap-6 lg:border-t-3 lg:border-ink lg:pt-8">
            {competitions.map((c) => (
              <li
                key={c.slug}
                className={`relative border-l-3 border-ink pb-8 pl-8 before:absolute before:top-[0.15rem] before:-left-[10px] before:size-[17px] before:rounded-full before:border-3 last:border-l-transparent last:pb-0 lg:border-l-0 lg:p-0 lg:before:top-[calc(-2rem-10px)] lg:before:left-0 ${
                  c.slug === "new-builders"
                    ? "before:border-csa-red before:bg-csa-red"
                    : "before:border-ink before:bg-concrete"
                }`}
              >
                <span className="block text-[0.9rem] font-semibold text-muted">{c.season}</span>
                <h3 className="mt-[0.15rem] mb-[0.35rem] font-display text-[2rem] leading-none font-extrabold">
                  <Link
                    href={`/competitions/${c.slug}`}
                    className="text-ink transition-colors duration-200 ease-out hover:text-csa-red"
                  >
                    {c.name}
                  </Link>
                </h3>
                <p className="text-[0.98rem] leading-[1.45]">
                  {c.where.replace("University of Cincinnati campus", "UC campus")}
                </p>
                <p className="text-[0.98rem] leading-[1.45] text-muted">{c.track}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${section} bg-white`} aria-labelledby="sponsors-title">
        <div className="wrap">
          <div className="mb-10">
            <h2 id="sponsors-title" className={display}>
              Backed by {sponsorCount} firms
            </h2>
            <p className={lede}>
              Our sponsors fund competition travel and Construction Connections, and many of them hire CSA members for
              co-ops and full-time roles.
            </p>
          </div>

          {(Object.keys(tiers) as TierKey[]).map((key) => (
            <div
              key={key}
              className="border-t border-rule py-6 md:grid md:grid-cols-[11rem_minmax(0,1fr)] md:items-baseline md:gap-8"
            >
              <h3 className="mb-3 font-head text-[0.95rem] leading-[1.1] font-semibold">
                <Link
                  href={`/sponsors/${key}`}
                  className="text-muted underline decoration-[#b7c1c8] underline-offset-[0.25em]"
                >
                  {tiers[key].title}
                </Link>
              </h3>
              <ul className={`flex flex-wrap ${tierNames[key]}`}>
                {tiers[key].sponsors.map((s) => (
                  <li key={s.name}>{s.name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-csa-red-dark py-[clamp(3.5rem,8vw,6rem)] text-white" aria-labelledby="join-title">
        <div className="wrap grid items-end gap-x-16 gap-y-6 lg:grid-cols-[auto_minmax(0,1fr)]">
          <h2
            id="join-title"
            className="font-display text-[clamp(3.5rem,10vw,7.5rem)] leading-[0.85] font-extrabold text-white"
          >
            Thursdays, 6 pm.
          </h2>
          <div>
            <p className="max-w-[38rem] text-[1.1rem] leading-[1.6]">
              Come to a general meeting and see what CSA is about. There’s nothing to sign up for first and nothing to
              pay. Questions? Email{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-semibold text-white underline underline-offset-[0.2em] focus-visible:outline-white"
              >
                {site.email}
              </a>
              .
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/about" variant="light">
                Join CSA
              </Button>
              <Button href="/calendar" variant="light">
                View the calendar
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
