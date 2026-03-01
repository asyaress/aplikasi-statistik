"use client";

import { useMemo, useState } from "react";
import { LargeTitle } from "@/components/Screen";
import { IOSSection } from "@/components/IOSSection";
import { Segmented } from "@/components/Segmented";
import { Slider } from "@/components/Slider";
import { Latex } from "@/components/Latex";
import { Sheet } from "@/components/Sheet";
import { HintGuide } from "@/components/HintGuide";
import { pValueForStat, buildPlotData } from "@/lib/stats";
import { DistributionPlot } from "@/components/DistributionPlot";

export default function VisualizerPage() {
  const [dist, setDist] = useState<"normal" | "t">("normal");
  const [tail, setTail] = useState<"two" | "left" | "right">("two");
  const [df, setDf] = useState(12);
  const [stat, setStat] = useState(1.2);
  const [open, setOpen] = useState(false);

  const p = useMemo(() => pValueForStat({ dist, tail, stat, df }), [dist, tail, stat, df]);
  const plot = useMemo(() => buildPlotData({ dist, df, stat, tail }), [dist, df, stat, tail]);

  return (
    <div className="px-4 pt-6">
      <LargeTitle title="Visualizer" subtitle="Drag nilai statistik uji → p-value berubah real-time." />
      <HintGuide
        items={[
          {
            name: "Distribusi",
            meaning: "Pilih bentuk kurva: normal atau t.",
          },
          {
            name: "df",
            meaning: "Derajat bebas untuk distribusi t.",
            higher: "Kurva t makin mirip normal.",
            lower: "Kurva t jadi lebih lebar di ekor.",
          },
          {
            name: "Arah uji",
            meaning: "Pilih two, left, atau right sesuai hipotesis alternatif.",
          },
          {
            name: "Nilai statistik",
            meaning: "Posisi nilai uji pada kurva.",
            higher: "Area ekor kanan berubah.",
            lower: "Area ekor kiri berubah.",
          },
          {
            name: "p-value",
            meaning: "Luas area ekstrem sesuai arah uji. Nilai kecil = bukti lebih kuat terhadap H0.",
          },
        ]}
      />

      <IOSSection title="Pengaturan">
        <div className="grid gap-3">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium">Distribusi</div>
            <Segmented
              value={dist}
              onChange={(v) => setDist(v as any)}
              options={[
                { label: "Normal", value: "normal" },
                { label: "t", value: "t" },
              ]}
            />
          </div>

          {dist === "t" && (
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium">df</div>
              <input
                type="number"
                value={df}
                min={2}
                step={1}
                onChange={(e) => setDf(Math.max(2, Number(e.target.value) || 2))}
                className="w-24 rounded-xl border hairline bg-white/70 px-3 py-2 text-sm outline-none"
              />
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="text-sm font-medium">Arah uji</div>
            <Segmented
              value={tail}
              onChange={(v) => setTail(v as any)}
              options={[
                { label: "Two", value: "two" },
                { label: "Left", value: "left" },
                { label: "Right", value: "right" },
              ]}
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium">Nilai statistik</div>
              <div className="text-sm tabular-nums text-muted">{stat.toFixed(2)}</div>
            </div>
            <Slider
              value={stat}
              min={-3.5}
              max={3.5}
              step={0.01}
              onChange={setStat}
            />
          </div>
        </div>
      </IOSSection>

      <div className="mt-3 rounded-ios bg-card p-4 shadow-ios-sm hairline border">
        <div className="text-xs text-muted">p-value</div>
        <div className="mt-1 text-2xl font-semibold tabular-nums">{p.toFixed(5)}</div>
        <div className="mt-3">
          <DistributionPlot data={plot} />
        </div>
        <button
          onClick={() => setOpen(true)}
          className="mt-3 w-full rounded-full bg-tint px-4 py-2 text-sm font-medium shadow-ios-sm"
        >
          Lihat Rumus
        </button>
      </div>

      <Sheet open={open} onClose={() => setOpen(false)} title="Rumus p-value">
        <div className="space-y-3 text-sm text-muted">
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">Two-tailed (simetris)</div>
            <div className="mt-2">
              <Latex block latex={"p\\text{-value} = 2\\,\\min\\{F(s),\\,1-F(s)\\}"} />
            </div>
            <div className="mt-2 text-xs">dengan <Latex latex={"F(s)"} /> adalah CDF.</div>
          </div>

          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">Right-tailed</div>
            <div className="mt-2">
              <Latex block latex={"p\\text{-value} = 1 - F(s)"} />
            </div>
          </div>

          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">Left-tailed</div>
            <div className="mt-2">
              <Latex block latex={"p\\text{-value} = F(s)"} />
            </div>
          </div>
        </div>
      </Sheet>

      <div className="h-10" />
    </div>
  );
}
