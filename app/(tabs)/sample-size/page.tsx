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
import { invZ, sampleSizeForMean } from "@/lib/stats";

type CaseId = "service" | "math" | "weight" | "app";

const CASES: Record<
  CaseId,
  {
    label: string;
    description: string;
    twoSided: "two" | "one";
    alpha: number;
    power: number;
    sigma: number;
    delta: number;
  }
> = {
  service: {
    label: "Waktu layanan",
    description: "Cari n agar bisa mendeteksi penurunan waktu layanan 2 menit.",
    twoSided: "two",
    alpha: 0.05,
    power: 0.8,
    sigma: 6,
    delta: 2,
  },
  math: {
    label: "Nilai matematika",
    description: "Cari n agar bisa menangkap kenaikan nilai rata-rata 3 poin.",
    twoSided: "two",
    alpha: 0.05,
    power: 0.9,
    sigma: 9,
    delta: 3,
  },
  weight: {
    label: "Berat produk",
    description: "Cari n agar bisa mendeteksi selisih berat 0.5 gram.",
    twoSided: "two",
    alpha: 0.05,
    power: 0.85,
    sigma: 1.4,
    delta: 0.5,
  },
  app: {
    label: "Waktu loading app",
    description: "Cari n untuk mendeteksi perbaikan loading minimal 0.3 detik.",
    twoSided: "one",
    alpha: 0.05,
    power: 0.8,
    sigma: 0.9,
    delta: 0.3,
  },
};

export default function SampleSizePage() {
  const initial = CASES.service;
  const [caseId, setCaseId] = useState<CaseId>("service");
  const [twoSided, setTwoSided] = useState<"two" | "one">(initial.twoSided);
  const [alpha, setAlpha] = useState(initial.alpha);
  const [power, setPower] = useState(initial.power);
  const [sigma, setSigma] = useState(initial.sigma);
  const [delta, setDelta] = useState(initial.delta);
  const [open, setOpen] = useState(false);
  const activeCase = CASES[caseId];

  const applyCase = (nextId: CaseId) => {
    const c = CASES[nextId];
    setCaseId(nextId);
    setTwoSided(c.twoSided);
    setAlpha(c.alpha);
    setPower(c.power);
    setSigma(c.sigma);
    setDelta(c.delta);
  };

  const zA = useMemo(() => {
    const a = Math.max(1e-6, Math.min(0.2, alpha));
    return twoSided === "two" ? invZ(1 - a / 2) : invZ(1 - a);
  }, [alpha, twoSided]);

  const zB = useMemo(() => {
    const p = Math.max(0.5, Math.min(0.999, power));
    return invZ(p);
  }, [power]);

  const n = useMemo(() => sampleSizeForMean({ zAlpha: zA, zBeta: zB, sigma, delta }), [zA, zB, sigma, delta]);

  return (
    <div className="px-4 pt-6">
      <LargeTitle title="Sample Size" subtitle="Cari ukuran sampel minimal untuk target power." />
      <HintGuide
        title="Acuan Slide 5 (klik untuk lihat)"
        items={[
          {
            name: "alpha",
            meaning: "Batas risiko salah tolak H0.",
            higher: "Syarat lebih longgar, n sering lebih kecil.",
            lower: "Syarat lebih ketat, n cenderung lebih besar.",
          },
          {
            name: "power",
            meaning: "Target kemampuan uji menangkap efek.",
            higher: "Biasanya butuh n lebih besar.",
            lower: "Biasanya n bisa lebih kecil.",
          },
          {
            name: "sigma (perkiraan)",
            meaning: "Perkiraan sebaran data.",
            higher: "Data dianggap lebih berisik, n cenderung naik.",
            lower: "Data dianggap lebih rapat, n cenderung turun.",
          },
          {
            name: "delta (efek)",
            meaning: "Perbedaan minimal yang ingin dideteksi.",
            higher: "Efek lebih mudah terlihat, n bisa turun.",
            lower: "Efek kecil lebih sulit terlihat, n naik.",
          },
          {
            name: "Hasil: n",
            meaning: "Perkiraan jumlah sampel minimum yang disarankan.",
          },
          {
            name: "z alpha dan z beta",
            meaning: "Nilai bantu dari distribusi normal untuk hitung n.",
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

      <IOSSection title="Input">
        <div className="grid gap-3">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium">Tipe uji</div>
            <Segmented
              value={twoSided}
              onChange={(v) => setTwoSided(v as any)}
              options={[
                { label: "Two-sided", value: "two" },
                { label: "One-sided", value: "one" },
              ]}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <NumberField label="α" value={alpha} step={0.01} min={0.001} max={0.2} onChange={setAlpha} />
            <NumberField label="Power" value={power} step={0.01} min={0.5} max={0.999} onChange={setPower} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <NumberField label="σ (perkiraan)" value={sigma} step={0.1} min={0.1} onChange={setSigma} />
            <NumberField label="δ (efek)" value={delta} step={0.1} min={0.1} onChange={setDelta} />
          </div>
        </div>
      </IOSSection>

      <div className="mt-3 rounded-ios bg-card p-4 shadow-ios-sm hairline border">
        <div className="text-xs text-muted">Hasil</div>
        <div className="mt-1 text-3xl font-semibold tabular-nums">n ≈ {n}</div>
        <div className="mt-2 text-sm text-muted">
          (menggunakan pendekatan distribusi normal)
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="text-xs text-muted">zα</div>
            <div className="mt-1 font-semibold tabular-nums">{zA.toFixed(4)}</div>
          </div>
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="text-xs text-muted">zβ</div>
            <div className="mt-1 font-semibold tabular-nums">{zB.toFixed(4)}</div>
          </div>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="mt-4 w-full rounded-full bg-tint px-4 py-2 text-sm font-medium shadow-ios-sm"
        >
          Lihat Rumus
        </button>
      </div>

      <Sheet open={open} onClose={() => setOpen(false)} title="Rumus ukuran sampel (mean)">
        <div className="space-y-3 text-sm text-muted">
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <Latex block latex={"n = \\frac{(z_{\\alpha}+z_{\\beta})^2\\,\\sigma^2}{\\delta^2}"} />
            <div className="mt-2 text-xs">
              Two-sided biasanya memakai <Latex latex={"z_{\\alpha/2}"} />.
            </div>
          </div>
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">Interpretasi</div>
            <div className="mt-2 text-xs">
              Jika n naik, standar error turun → lebih mudah mendeteksi efek δ → power naik.
            </div>
          </div>
        </div>
      </Sheet>

      <div className="h-10" />
    </div>
  );
}
