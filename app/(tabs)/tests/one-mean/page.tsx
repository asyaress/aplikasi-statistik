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
import { pValueForZ, pValueForT } from "@/lib/stats";
import { DistributionPlot } from "@/components/DistributionPlot";
import { buildPlotData } from "@/lib/stats";

type Tail = "two" | "left" | "right";
type CaseId = "delivery" | "math" | "canteen" | "sleep" | "plant";

const CASES: Record<
  CaseId,
  {
    label: string;
    description: string;
    mu0: number;
    n: number;
    xbar: number;
    knownSigma: "known" | "unknown";
    sigma: number;
    s: number;
    alpha: number;
    tail: Tail;
  }
> = {
  delivery: {
    label: "Waktu layanan",
    description: "Apakah rata-rata waktu layanan lebih cepat dari target 30 menit?",
    mu0: 30,
    n: 36,
    xbar: 28.5,
    knownSigma: "unknown",
    sigma: 6,
    s: 6,
    alpha: 0.05,
    tail: "left",
  },
  math: {
    label: "Nilai matematika",
    description: "Apakah rata-rata nilai tryout lebih tinggi dari 75?",
    mu0: 75,
    n: 30,
    xbar: 78.2,
    knownSigma: "unknown",
    sigma: 8,
    s: 7.5,
    alpha: 0.05,
    tail: "right",
  },
  canteen: {
    label: "Waktu antre kantin",
    description: "Apakah rata-rata antre lebih kecil dari 12 menit?",
    mu0: 12,
    n: 25,
    xbar: 10.8,
    knownSigma: "unknown",
    sigma: 2.4,
    s: 2.6,
    alpha: 0.05,
    tail: "left",
  },
  sleep: {
    label: "Jam tidur siswa",
    description: "Apakah rata-rata jam tidur berbeda dari 7 jam?",
    mu0: 7,
    n: 28,
    xbar: 6.6,
    knownSigma: "unknown",
    sigma: 1.1,
    s: 1.2,
    alpha: 0.05,
    tail: "two",
  },
  plant: {
    label: "Tinggi tanaman",
    description: "Apakah rata-rata tinggi tanaman setelah pupuk lebih dari 20 cm?",
    mu0: 20,
    n: 22,
    xbar: 21.4,
    knownSigma: "unknown",
    sigma: 2.1,
    s: 2.0,
    alpha: 0.05,
    tail: "right",
  },
};

export default function OneMeanPage() {
  const initial = CASES.delivery;
  const [caseId, setCaseId] = useState<CaseId>("delivery");
  const [mu0, setMu0] = useState(initial.mu0);
  const [n, setN] = useState(initial.n);
  const [xbar, setXbar] = useState(initial.xbar);
  const [knownSigma, setKnownSigma] = useState<"known" | "unknown">(initial.knownSigma);
  const [sigma, setSigma] = useState(initial.sigma);
  const [s, setS] = useState(initial.s);
  const [alpha, setAlpha] = useState(initial.alpha);
  const [tail, setTail] = useState<Tail>(initial.tail);
  const [open, setOpen] = useState(false);
  const activeCase = CASES[caseId];

  const applyCase = (nextId: CaseId) => {
    const c = CASES[nextId];
    setCaseId(nextId);
    setMu0(c.mu0);
    setN(c.n);
    setXbar(c.xbar);
    setKnownSigma(c.knownSigma);
    setSigma(c.sigma);
    setS(c.s);
    setAlpha(c.alpha);
    setTail(c.tail);
  };

  const stat = useMemo(() => {
    const denom = (knownSigma === "known" ? sigma : s) / Math.sqrt(Math.max(1, n));
    return denom === 0 ? 0 : (xbar - mu0) / denom;
  }, [xbar, mu0, sigma, s, n, knownSigma]);

  const pValue = useMemo(() => {
    if (knownSigma === "known") return pValueForZ({ stat, tail });
    return pValueForT({ stat, tail, df: Math.max(1, n - 1) });
  }, [knownSigma, stat, tail, n]);

  const decision = useMemo(() => (pValue < alpha ? "Tolak H0" : "Gagal menolak H0"), [pValue, alpha]);

  const plot = useMemo(() => {
    const dist = knownSigma === "known" ? "normal" : "t";
    const df = Math.max(2, n - 1);
    return buildPlotData({ dist, df, stat, tail });
  }, [knownSigma, n, stat, tail]);

  return (
    <div className="px-4 pt-6">
      <LargeTitle title="One-Sample Mean" subtitle="Uji rata-rata satu kelompok terhadap nilai target (mu0)." />
      <HintGuide
        title="Acuan Slide 4 (klik untuk lihat)"
        items={[
          {
            name: "Kapan pakai uji ini",
            meaning: "Dipakai untuk cek rata-rata satu kelompok terhadap target (mu0).",
          },
          {
            name: "t-test",
            meaning: "Biasanya dipakai saat sigma populasi tidak diketahui (kasus paling umum).",
          },
          {
            name: "t, df, p-value",
            meaning: "Tiga output utama yang biasa dilaporkan pada uji rata-rata satu kelompok.",
          },
        ]}
      />
      <HintGuide
        items={[
          {
            name: "mu0",
            meaning: "Rata-rata acuan yang diuji di H0.",
            higher: "Target acuan jadi lebih tinggi.",
            lower: "Target acuan jadi lebih rendah.",
          },
          {
            name: "n",
            meaning: "Jumlah data sampel.",
            higher: "Hasil uji biasanya lebih stabil.",
            lower: "Hasil lebih sensitif terhadap variasi data.",
          },
          {
            name: "x bar",
            meaning: "Rata-rata hasil data yang diamati.",
            higher: "Mendorong statistik uji ke arah nilai positif.",
            lower: "Mendorong statistik uji ke arah nilai negatif.",
          },
          {
            name: "alpha",
            meaning: "Batas risiko salah tolak H0.",
            higher: "Lebih mudah tolak H0.",
            lower: "Lebih ketat saat menolak H0.",
          },
          {
            name: "sigma / s",
            meaning: "Ukuran sebaran data. Sigma dipakai jika diketahui, s jika tidak.",
            higher: "Statistik uji cenderung mengecil.",
            lower: "Statistik uji cenderung membesar.",
          },
          {
            name: "Output: keputusan",
            meaning: "Tolak atau gagal menolak H0 berdasarkan p-value dibanding alpha.",
          },
          {
            name: "Z atau t",
            meaning: "Nilai statistik uji. Makin jauh dari 0 berarti data makin ekstrem.",
          },
          {
            name: "df",
            meaning: "Derajat bebas, untuk one-sample t-test nilainya n - 1.",
          },
          {
            name: "p-value",
            meaning: "Peluang dapat hasil setidaknya se-ekstrem ini jika H0 benar.",
            lower: "Bukti terhadap H0 makin kuat.",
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

      <IOSSection title="Model">
        <div className="flex items-center justify-between">
          <div className="text-sm font-medium">σ</div>
          <Segmented
            value={knownSigma}
            onChange={(v) => setKnownSigma(v as any)}
            options={[
              { label: "Diketahui", value: "known" },
              { label: "Tidak", value: "unknown" },
            ]}
          />
        </div>
        <div className="mt-3 flex items-center justify-between">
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

      <IOSSection title="Input">
        <div className="grid grid-cols-2 gap-3">
          <NumberField label="μ₀" value={mu0} step={0.1} onChange={setMu0} />
          <NumberField label="n" value={n} step={1} min={2} onChange={(v) => setN(Math.round(Math.max(2, v)))} />
          <NumberField label="x̄" value={xbar} step={0.1} onChange={setXbar} />
          <NumberField label="α" value={alpha} step={0.01} min={0.001} max={0.2} onChange={setAlpha} />
          {knownSigma === "known" ? (
            <NumberField label="σ" value={sigma} step={0.1} min={0.001} onChange={setSigma} />
          ) : (
            <NumberField label="s" value={s} step={0.1} min={0.001} onChange={setS} />
          )}
        </div>
      </IOSSection>

      <div className="mt-3 rounded-ios bg-card p-4 shadow-ios-sm hairline border">
        <div className="text-xs text-muted">Output</div>
        <div className="mt-1 text-2xl font-semibold">{decision}</div>

        <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="text-xs text-muted">{knownSigma === "known" ? "Z" : "t"}</div>
            <div className="mt-1 font-semibold tabular-nums">{stat.toFixed(4)}</div>
          </div>
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="text-xs text-muted">df</div>
            <div className="mt-1 font-semibold tabular-nums">{knownSigma === "known" ? "-" : Math.max(1, n - 1)}</div>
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

      <Sheet open={open} onClose={() => setOpen(false)} title="Rumus One-Sample Mean">
        <div className="space-y-3 text-sm text-muted">
          {knownSigma === "known" ? (
            <div className="rounded-ios bg-white/70 p-3 hairline border">
              <div className="font-medium text-text">Z-test (σ diketahui)</div>
              <div className="mt-2"><Latex block latex={"Z=\\frac{\\bar{x}-\\mu_0}{\\sigma/\\sqrt{n}}"} /></div>
            </div>
          ) : (
            <div className="rounded-ios bg-white/70 p-3 hairline border">
              <div className="font-medium text-text">t-test (σ tidak diketahui)</div>
              <div className="mt-2"><Latex block latex={"t=\\frac{\\bar{x}-\\mu_0}{s/\\sqrt{n}},\\quad df=n-1"} /></div>
            </div>
          )}
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">Keputusan</div>
            <div className="mt-2 text-xs">
              Tolak H0 jika <Latex latex={"p\\text{-value}<\\alpha"} />.
            </div>
          </div>
        </div>
      </Sheet>

      <div className="h-10" />
    </div>
  );
}
