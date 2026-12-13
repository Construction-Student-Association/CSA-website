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

/** Contrasting chart: horizontal meter bars (not a pie). */
export default function AdminRadialBars({
  title,
  slices,
  emptyLabel = "No data yet",
}: Props) {
  const total = slices.reduce((n, s) => n + s.count, 0);
  const max = Math.max(1, ...slices.map((s) => s.count));

  return (
    <div aria-label={title}>
      {total === 0 ? (
        <p className="text-sm text-steel">{emptyLabel}</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {slices.map((s) => {
            const pct = total === 0 ? 0 : Math.round((s.count / total) * 100);
            return (
              <li key={s.label}>
                <div className="mb-1.5 flex items-baseline justify-between gap-2 text-sm">
                  <span className="font-medium text-steel-dark">{s.label}</span>
                  <span className="tabular-nums text-steel">
                    <strong className="text-steel-dark">{s.count}</strong> · {pct}%
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-mist">
                  <div
                    className="h-full rounded-full transition-[width] duration-500"
                    style={{
                      width: `${(s.count / max) * 100}%`,
                      background: s.color,
                    }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
