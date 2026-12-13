"use client";

type Slice = {
  label: string;
  count: number;
  color: string;
};

type Props = {
  title: string;
  slices: Slice[];
  emptyLabel?: string;
};

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  startAngle: number,
  endAngle: number,
) {
  const large = endAngle - startAngle > 180 ? 1 : 0;
  const o0 = polar(cx, cy, rOuter, startAngle);
  const o1 = polar(cx, cy, rOuter, endAngle);
  const i1 = polar(cx, cy, rInner, endAngle);
  const i0 = polar(cx, cy, rInner, startAngle);
  return [
    `M ${o0.x} ${o0.y}`,
    `A ${rOuter} ${rOuter} 0 ${large} 1 ${o1.x} ${o1.y}`,
    `L ${i1.x} ${i1.y}`,
    `A ${rInner} ${rInner} 0 ${large} 0 ${i0.x} ${i0.y}`,
    "Z",
  ].join(" ");
}

export default function AdminDonutChart({
  title,
  slices,
  emptyLabel = "No data yet",
}: Props) {
  const total = slices.reduce((n, s) => n + s.count, 0);
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const rOuter = 88;
  const rInner = 52;

  let angle = 0;
  const paths =
    total === 0
      ? []
      : slices
          .filter((s) => s.count > 0)
          .map((s) => {
            const sweep = (s.count / total) * 360;
            const start = angle;
            const end = angle + Math.max(sweep, 0.01);
            angle = end;
            return { ...s, start, end, pct: Math.round((s.count / total) * 100) };
          });

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="relative mx-auto shrink-0">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label={title}
        >
          {total === 0 ? (
            <circle
              cx={cx}
              cy={cy}
              r={(rOuter + rInner) / 2}
              fill="none"
              stroke="rgb(223 229 232)"
              strokeWidth={rOuter - rInner}
            />
          ) : (
            paths.map((p) => (
              <path
                key={p.label}
                d={arcPath(cx, cy, rOuter, rInner, p.start, p.end)}
                fill={p.color}
              />
            ))
          )}
          <text
            x={cx}
            y={cy - 6}
            textAnchor="middle"
            className="fill-steel-dark"
            style={{ fontSize: 22, fontWeight: 700 }}
          >
            {total}
          </text>
          <text
            x={cx}
            y={cy + 14}
            textAnchor="middle"
            className="fill-steel"
            style={{ fontSize: 11 }}
          >
            total
          </text>
        </svg>
      </div>
      <ul className="min-w-0 flex-1 space-y-2">
        {total === 0 ? (
          <li className="text-sm text-steel">{emptyLabel}</li>
        ) : (
          paths.map((p) => (
            <li key={p.label} className="flex items-center gap-2 text-sm">
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ background: p.color }}
                aria-hidden
              />
              <span className="min-w-0 flex-1 truncate text-steel-dark">
                {p.label}
              </span>
              <span className="font-semibold text-steel-dark">
                {p.count}
                <span className="ml-1 font-normal text-steel">({p.pct}%)</span>
              </span>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
