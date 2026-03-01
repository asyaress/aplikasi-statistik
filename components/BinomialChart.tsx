"use client";

import { useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { binomialPmf } from "@/lib/stats";

type Tail = "right" | "left" | "two";

export function BinomialChart({ n, p, c, tail }: { n: number; p: number; c: number; tail: Tail }) {
  const data = useMemo(() => {
    const arr = [];
    for (let k = 0; k <= n; k++) {
      arr.push({ k, prob: binomialPmf(n, p, k) });
    }
    return arr;
  }, [n, p]);

  return (
    <div className="rounded-ios bg-white/70 p-3 hairline border">
      <div className="mb-2 text-xs font-semibold text-muted">
        Distribusi Binomial (area kritis: {tail === "right" ? "k > c" : tail === "left" ? "k < c" : "dua sisi"})
      </div>
      <div style={{ width: "100%", height: 220 }}>
        <ResponsiveContainer>
          <BarChart data={data} margin={{ left: 4, right: 4, top: 10, bottom: 10 }}>
            <XAxis dataKey="k" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip
              formatter={(v: any) => [Number(v).toFixed(6), "P(X=k)"]}
              labelFormatter={(l) => `k = ${l}`}
              contentStyle={{ borderRadius: 14 }}
            />
            <Bar dataKey="prob" radius={[8, 8, 8, 8]}>
              {data.map((entry, idx) => {
                const k = entry.k;
                const isCritical =
                  tail === "right"
                    ? k > c
                    : tail === "left"
                      ? k < c
                      : Math.abs(k - n * p) >= Math.abs(c - n * p);
                const fill = isCritical ? "rgba(140,160,80,0.85)" : "rgba(20,20,20,0.15)";
                return <Cell key={`cell-${idx}`} fill={fill} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
