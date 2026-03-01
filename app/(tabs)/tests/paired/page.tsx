"use client";

import { useMemo, useState } from "react";
import { LargeTitle } from "@/components/Screen";
import { IOSSection } from "@/components/IOSSection";
import { Segmented } from "@/components/Segmented";
import { NumberField } from "@/components/NumberField";
import { Sheet } from "@/components/Sheet";
import { Latex } from "@/components/Latex";
import { HintGuide } from "@/components/HintGuide";
import { CasePicker } from "@/components/CasePicker";
import { pValueForT } from "@/lib/stats";
import { buildPlotData } from "@/lib/stats";
import { DistributionPlot } from "@/components/DistributionPlot";

type Tail = "two" | "left" | "right";
type CaseId = "focus" | "typing" | "exercise" | "sleep";

const CASES: Record<
  CaseId,
  {
    label: string;
    description: string;
    n: number;
    dbar: number;
    sd: number;
    d0: number;
    alpha: number;
    tail: Tail;
  }
> = {
  focus: {
    label: "Skor fokus",
    description: "Bandingkan skor fokus sebelum vs sesudah teknik belajar baru.",
    n: 12,
    dbar: 2.1,
    sd: 2.5,
    d0: 0,
    alpha: 0.05,
    tail: "right",
  },
  typing: {
    label: "Kecepatan mengetik",
    description: "Bandingkan WPM sebelum dan sesudah latihan 2 minggu.",
    n: 15,
    dbar: 5.2,
    sd: 6.4,
    d0: 0,
    alpha: 0.05,
    tail: "right",
  },
  exercise: {
    label: "Waktu lari",
    description: "Bandingkan waktu lari sebelum dan sesudah program latihan.",
    n: 14,
    dbar: -0.6,
    sd: 0.9,
    d0: 0,
    alpha: 0.05,
    tail: "left",
  },
  sleep: {
    label: "Jam tidur",
    description: "Bandingkan lama tidur sebelum vs sesudah aturan tanpa gadget malam.",
    n: 16,
    dbar: 0.7,
    sd: 1.1,
    d0: 0,
    alpha: 0.05,
    tail: "right",
  },
};

export default function PairedPage() {
  const initial = CASES.focus;
  const [caseId, setCaseId] = useState<CaseId>("focus");
  const [n, setN] = useState(initial.n);
  const [dbar, setDbar] = useState(initial.dbar);
  const [sd, setSd] = useState(initial.sd);
  const [d0, setD0] = useState(initial.d0);
  const [alpha, setAlpha] = useState(initial.alpha);
  const [tail, setTail] = useState<Tail>(initial.tail);
  const [open, setOpen] = useState(false);
  const activeCase = CASES[caseId];

  const applyCase = (nextId: CaseId) => {
    const c = CASES[nextId];
    setCaseId(nextId);
    setN(c.n);
    setDbar(c.dbar);
    setSd(c.sd);
    setD0(c.d0);
    setAlpha(c.alpha);
    setTail(c.tail);
  };

  const t = useMemo(() => {
    const denom = sd / Math.sqrt(Math.max(1, n));
    return denom === 0 ? 0 : (dbar - d0) / denom;
  }, [sd, n, dbar, d0]);

  const df = useMemo(() => Math.max(1, n - 1), [n]);
  const pValue = useMemo(() => pValueForT({ stat: t, tail, df }), [t, tail, df]);
  const decision = useMemo(() => (pValue < alpha ? "Tolak H0" : "Gagal menolak H0"), [pValue, alpha]);
  const plot = useMemo(() => buildPlotData({ dist: "t", df: Math.max(2, df), stat: t, tail }), [df, t, tail]);

  return (
    <div className="px-4 pt-6">
      <LargeTitle title="Paired t-test" subtitle="Contoh: skor fokus sebelum vs sesudah (orang yang sama)." />
      <HintGuide
        items={[
          {
            name: "n",
            meaning: "Jumlah pasangan data (orang yang sama, sebelum-sesudah).",
            higher: "Hasil lebih stabil.",
            lower: "Hasil lebih mudah berubah.",
          },
          {
            name: "d bar",
            meaning: "Rata-rata selisih (before - after).",
            higher: "Cenderung mendorong statistik uji naik.",
            lower: "Cenderung mendorong statistik uji turun.",
          },
          {
            name: "s_d",
            meaning: "Sebaran nilai selisih.",
            higher: "Uji lebih sulit menemukan perbedaan.",
            lower: "Uji lebih mudah menemukan perbedaan.",
          },
          {
            name: "d0",
            meaning: "Selisih acuan yang diuji (umumnya 0).",
          },
          {
            name: "alpha",
            meaning: "Batas risiko salah tolak H0.",
            higher: "Lebih mudah tolak H0.",
            lower: "Lebih ketat menolak H0.",
          },
          {
            name: "Output: keputusan, t, df, p-value",
            meaning: "Keputusan akhir ditentukan dengan membandingkan p-value terhadap alpha.",
          },
        ]}
      />

      <IOSSection title="Study Case">
        <div className="grid gap-3">
          <CasePicker
            label="Pilih kasus"
            value={caseId}
            onChange={(v) => applyCase(v as CaseId)}
            options={(Object.keys(CASES) as CaseId[]).map((key) => ({
              value: key,
              label: CASES[key].label,
            }))}
          />
          <div className="rounded-ios bg-white/70 p-3 hairline border text-xs text-muted">
            {activeCase.description}
          </div>
        </div>
      </IOSSection>

      <IOSSection title="Pengaturan">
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
      </IOSSection>

      <IOSSection title="Input (ringkasan selisih D = Before - After)">
        <div className="grid grid-cols-2 gap-3">
          <NumberField label="n" value={n} step={1} min={2} onChange={(v) => setN(Math.round(Math.max(2, v)))} />
          <NumberField label="d̄" value={dbar} step={0.1} onChange={setDbar} />
          <NumberField label="s_d" value={sd} step={0.1} min={0.001} onChange={setSd} />
          <NumberField label="d₀" value={d0} step={0.1} onChange={setD0} />
          <NumberField label="α" value={alpha} step={0.01} min={0.001} max={0.2} onChange={setAlpha} />
        </div>
      </IOSSection>

      <div className="mt-3 rounded-ios bg-card p-4 shadow-ios-sm hairline border">
        <div className="text-xs text-muted">Output</div>
        <div className="mt-1 text-2xl font-semibold">{decision}</div>

        <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="text-xs text-muted">t</div>
            <div className="mt-1 font-semibold tabular-nums">{t.toFixed(4)}</div>
          </div>
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="text-xs text-muted">df</div>
            <div className="mt-1 font-semibold tabular-nums">{df}</div>
          </div>
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="text-xs text-muted">p-value</div>
            <div className="mt-1 font-semibold tabular-nums">{pValue.toFixed(6)}</div>
          </div>
        </div>

        <div className="mt-3">
          <DistributionPlot data={plot} />
        </div>

        <button
          onClick={() => setOpen(true)}
          className="mt-4 w-full rounded-full bg-tint px-4 py-2 text-sm font-medium shadow-ios-sm"
        >
          Lihat Rumus
        </button>
      </div>

      <Sheet open={open} onClose={() => setOpen(false)} title="Rumus Paired t-test">
        <div className="space-y-3 text-sm text-muted">
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">Definisi selisih</div>
            <div className="mt-2"><Latex block latex={"D_i = X_{1i}-X_{2i}"} /></div>
          </div>
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">Statistik uji</div>
            <div className="mt-2"><Latex block latex={"t=\\frac{\\bar{d}-d_0}{s_d/\\sqrt{n}},\\quad df=n-1"} /></div>
          </div>
        </div>
      </Sheet>

      <div className="h-10" />
    </div>
  );
}
