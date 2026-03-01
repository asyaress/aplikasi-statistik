"use client";

type BoxplotGroup = {
  label: string;
  mean: number;
  sd: number;
  color?: string;
};

type BoxStats = {
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
};

function statsFromMeanSd(mean: number, sd: number): BoxStats {
  const safeSd = Math.max(0.001, sd);
  const q1 = mean - 0.674 * safeSd;
  const median = mean;
  const q3 = mean + 0.674 * safeSd;
  const iqr = q3 - q1;
  return {
    min: q1 - 1.5 * iqr,
    q1,
    median,
    q3,
    max: q3 + 1.5 * iqr,
  };
}

export function BoxplotCompare({ groups }: { groups: BoxplotGroup[] }) {
  const computed = groups.map((g) => ({ ...g, stats: statsFromMeanSd(g.mean, g.sd) }));
  const globalMin = Math.min(...computed.map((g) => g.stats.min));
  const globalMax = Math.max(...computed.map((g) => g.stats.max));
  const span = Math.max(1e-6, globalMax - globalMin);
  const pad = span * 0.08;
  const axisMin = globalMin - pad;
  const axisMax = globalMax + pad;
  const axisSpan = Math.max(1e-6, axisMax - axisMin);
  const toPct = (v: number) => ((v - axisMin) / axisSpan) * 100;

  return (
    <div className="rounded-ios bg-white/70 p-3 hairline border">
      <div className="text-xs font-semibold text-muted">Boxplot Ringkas (estimasi)</div>
      <div className="mt-1 text-[11px] text-muted">
        Dibentuk dari mean dan simpangan baku (s), jadi ini visual bantu untuk membandingkan sebaran.
      </div>

      <div className="mt-3 space-y-3">
        {computed.map((g, idx) => {
          const color = g.color ?? (idx === 0 ? "rgba(140,160,80,0.75)" : "rgba(20,20,20,0.28)");
          const { min, q1, median, q3, max } = g.stats;
          return (
            <div key={g.label}>
              <div className="text-xs font-medium text-text">{g.label}</div>
              <div className="relative mt-1 h-10 rounded-xl bg-white/80 hairline border">
                <div
                  className="absolute top-1/2 h-px -translate-y-1/2 bg-[rgba(20,20,20,0.45)]"
                  style={{ left: `${toPct(min)}%`, width: `${Math.max(0.5, toPct(max) - toPct(min))}%` }}
                />
                <div
                  className="absolute top-1/2 h-5 -translate-y-1/2 rounded-md border"
                  style={{
                    left: `${toPct(q1)}%`,
                    width: `${Math.max(0.5, toPct(q3) - toPct(q1))}%`,
                    background: color,
                    borderColor: "rgba(20,20,20,0.12)",
                  }}
                />
                <div
                  className="absolute top-1/2 h-6 w-[2px] -translate-y-1/2 bg-[rgba(20,20,20,0.8)]"
                  style={{ left: `${toPct(median)}%` }}
                />
              </div>
              <div className="mt-1 text-[11px] tabular-nums text-muted">
                min {min.toFixed(1)} | Q1 {q1.toFixed(1)} | median {median.toFixed(1)} | Q3 {q3.toFixed(1)} | max {max.toFixed(1)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
