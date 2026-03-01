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
import { BoxplotCompare } from "@/components/BoxplotCompare";
import { twoSampleStats, pValueForT } from "@/lib/stats";
import { buildPlotData } from "@/lib/stats";
import { DistributionPlot } from "@/components/DistributionPlot";

type Method = "welch" | "pooled";
type Tail = "two" | "left" | "right";
type CaseId = "class" | "study" | "running" | "loading" | "snack";

const CASES: Record<
  CaseId,
  {
    label: string;
    description: string;
    method: Method;
    tail: Tail;
    alpha: number;
    n1: number;
    x1: number;
    s1: number;
    n2: number;
    x2: number;
    s2: number;
    d0: number;
    group1: string;
    group2: string;
  }
> = {
  class: {
    label: "Kelas A vs B",
    description: "Bandingkan rata-rata nilai dua kelas yang berbeda.",
    method: "welch",
    tail: "two",
    alpha: 0.05,
    n1: 20,
    x1: 78,
    s1: 8,
    n2: 22,
    x2: 74,
    s2: 7,
    d0: 0,
    group1: "Kelas A",
    group2: "Kelas B",
  },
  study: {
    label: "Metode belajar",
    description: "Bandingkan nilai kelompok video belajar vs buku cetak.",
    method: "welch",
    tail: "two",
    alpha: 0.05,
    n1: 24,
    x1: 82,
    s1: 6.5,
    n2: 23,
    x2: 77.5,
    s2: 7.8,
    d0: 0,
    group1: "Video",
    group2: "Buku",
  },
  running: {
    label: "Waktu lari",
    description: "Bandingkan waktu rata-rata lari 100m klub A dan klub B.",
    method: "welch",
    tail: "two",
    alpha: 0.05,
    n1: 18,
    x1: 13.1,
    s1: 0.7,
    n2: 18,
    x2: 13.8,
    s2: 0.8,
    d0: 0,
    group1: "Klub A",
    group2: "Klub B",
  },
  loading: {
    label: "Waktu loading app",
    description: "Bandingkan durasi loading versi lama dan versi baru.",
    method: "welch",
    tail: "left",
    alpha: 0.05,
    n1: 30,
    x1: 2.1,
    s1: 0.5,
    n2: 30,
    x2: 2.5,
    s2: 0.6,
    d0: 0,
    group1: "Versi baru",
    group2: "Versi lama",
  },
  snack: {
    label: "Berat snack",
    description: "Bandingkan berat rata-rata snack dari dua mesin produksi.",
    method: "pooled",
    tail: "two",
    alpha: 0.05,
    n1: 25,
    x1: 49.8,
    s1: 1.7,
    n2: 25,
    x2: 48.9,
    s2: 1.6,
    d0: 0,
    group1: "Mesin 1",
    group2: "Mesin 2",
  },
};

export default function TwoMeanPage() {
  const initial = CASES.class;
  const [caseId, setCaseId] = useState<CaseId>("class");
  const [method, setMethod] = useState<Method>(initial.method);
  const [tail, setTail] = useState<Tail>(initial.tail);
  const [alpha, setAlpha] = useState(initial.alpha);
  const [n1, setN1] = useState(initial.n1);
  const [x1, setX1] = useState(initial.x1);
  const [s1, setS1] = useState(initial.s1);
  const [n2, setN2] = useState(initial.n2);
  const [x2, setX2] = useState(initial.x2);
  const [s2, setS2] = useState(initial.s2);
  const [d0, setD0] = useState(initial.d0);
  const [open, setOpen] = useState(false);
  const activeCase = CASES[caseId];

  const applyCase = (nextId: CaseId) => {
    const c = CASES[nextId];
    setCaseId(nextId);
    setMethod(c.method);
    setTail(c.tail);
    setAlpha(c.alpha);
    setN1(c.n1);
    setX1(c.x1);
    setS1(c.s1);
    setN2(c.n2);
    setX2(c.x2);
    setS2(c.s2);
    setD0(c.d0);
  };

  const { t, df } = useMemo(() => twoSampleStats({ method, n1, x1, s1, n2, x2, s2, d0 }), [method, n1, x1, s1, n2, x2, s2, d0]);
  const pValue = useMemo(() => pValueForT({ stat: t, tail, df }), [t, tail, df]);
  const decision = useMemo(() => (pValue < alpha ? "Tolak H0" : "Gagal menolak H0"), [pValue, alpha]);

  const plot = useMemo(() => buildPlotData({ dist: "t", df, stat: t, tail }), [df, t, tail]);

  return (
    <div className="px-4 pt-6">
      <LargeTitle title="Two-Sample Mean" subtitle="Bandingkan rata-rata dua grup dan lihat visual boxplot." />
      <HintGuide
        title="Acuan Slide 5 (klik untuk lihat)"
        items={[
          {
            name: "Ukuran sampel (n)",
            meaning: "Untuk mendeteksi perbedaan kecil, biasanya butuh n lebih besar.",
          },
          {
            name: "Power",
            meaning: "Power adalah peluang menangkap perbedaan saat perbedaan itu memang ada.",
          },
          {
            name: "Boxplot",
            meaning: "Boxplot membantu melihat pusat data, sebaran, dan perbedaan dua grup secara cepat.",
          },
        ]}
      />
      <HintGuide
        items={[
          {
            name: "n1 dan n2",
            meaning: "Jumlah data pada grup 1 dan grup 2.",
            higher: "Perbandingan dua grup jadi lebih stabil.",
            lower: "Hasil uji lebih mudah berubah karena noise.",
          },
          {
            name: "x bar1 dan x bar2",
            meaning: "Rata-rata masing-masing grup.",
            higher: "Selisih rata-rata bisa makin besar jika salah satu naik.",
            lower: "Selisih rata-rata bisa mengecil jika makin dekat.",
          },
          {
            name: "s1 dan s2",
            meaning: "Sebaran nilai dalam tiap grup.",
            higher: "Uji cenderung lebih sulit mendeteksi perbedaan.",
            lower: "Uji cenderung lebih mudah melihat perbedaan.",
          },
          {
            name: "d0",
            meaning: "Selisih acuan yang diuji (biasanya 0).",
            higher: "Patokan selisih yang harus dilampaui jadi lebih besar.",
            lower: "Patokan jadi lebih kecil.",
          },
          {
            name: "alpha",
            meaning: "Batas risiko salah tolak H0.",
            higher: "Lebih mudah tolak H0.",
            lower: "Lebih ketat menolak H0.",
          },
          {
            name: "Output: keputusan",
            meaning: "Ringkasan hasil uji dari p-value terhadap alpha.",
          },
          {
            name: "t, df, p-value",
            meaning: "t = statistik uji, df = derajat bebas, p-value = tingkat bukti terhadap H0.",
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
        <div className="grid gap-3">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium">Metode</div>
            <Segmented
              value={method}
              onChange={(v) => setMethod(v as Method)}
              options={[
                { label: "Welch", value: "welch" },
                { label: "Pooled", value: "pooled" },
              ]}
            />
          </div>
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
        </div>
      </IOSSection>

      <IOSSection title="Input (ringkasan)">
        <div className="grid grid-cols-2 gap-3">
          <NumberField label="n₁" value={n1} step={1} min={2} onChange={(v) => setN1(Math.round(Math.max(2, v)))} />
          <NumberField label="x̄₁" value={x1} step={0.1} onChange={setX1} />
          <NumberField label="s₁" value={s1} step={0.1} min={0.001} onChange={setS1} />

          <NumberField label="n₂" value={n2} step={1} min={2} onChange={(v) => setN2(Math.round(Math.max(2, v)))} />
          <NumberField label="x̄₂" value={x2} step={0.1} onChange={setX2} />
          <NumberField label="s₂" value={s2} step={0.1} min={0.001} onChange={setS2} />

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
            <div className="mt-1 font-semibold tabular-nums">{df.toFixed(1)}</div>
          </div>
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="text-xs text-muted">p-value</div>
            <div className="mt-1 font-semibold tabular-nums">{pValue.toFixed(6)}</div>
          </div>
        </div>

        <div className="mt-3">
          <DistributionPlot data={plot} />
        </div>
        <div className="mt-3">
          <BoxplotCompare
            groups={[
              { label: activeCase.group1, mean: x1, sd: s1, color: "rgba(140,160,80,0.75)" },
              { label: activeCase.group2, mean: x2, sd: s2, color: "rgba(20,20,20,0.25)" },
            ]}
          />
        </div>

        <button
          onClick={() => setOpen(true)}
          className="mt-4 w-full rounded-full bg-tint px-4 py-2 text-sm font-medium shadow-ios-sm"
        >
          Lihat Rumus
        </button>
      </div>

      <Sheet open={open} onClose={() => setOpen(false)} title="Rumus Two-Sample Mean">
        <div className="space-y-3 text-sm text-muted">
          {method === "welch" ? (
            <div className="rounded-ios bg-white/70 p-3 hairline border">
              <div className="font-medium text-text">Welch (varians beda)</div>
              <div className="mt-2"><Latex block latex={"t' = \\frac{(\\bar{x}_1-\\bar{x}_2)-d_0}{\\sqrt{\\frac{s_1^2}{n_1}+\\frac{s_2^2}{n_2}}}"} /></div>
              <div className="mt-2 text-xs">df dihitung aproksimasi Welch–Satterthwaite.</div>
            </div>
          ) : (
            <div className="rounded-ios bg-white/70 p-3 hairline border">
              <div className="font-medium text-text">Pooled (varians sama)</div>
              <div className="mt-2"><Latex block latex={"s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}"} /></div>
              <div className="mt-2"><Latex block latex={"t=\\frac{(\\bar{x}_1-\\bar{x}_2)-d_0}{s_p\\sqrt{\\frac{1}{n_1}+\\frac{1}{n_2}}},\\quad df=n_1+n_2-2"} /></div>
            </div>
          )}
        </div>
      </Sheet>

      <div className="h-10" />
    </div>
  );
}
