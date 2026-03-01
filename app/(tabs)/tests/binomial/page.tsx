"use client";

import { useEffect, useMemo, useState } from "react";
import { LargeTitle } from "@/components/Screen";
import { IOSSection } from "@/components/IOSSection";
import { Segmented } from "@/components/Segmented";
import { NumberField } from "@/components/NumberField";
import { Sheet } from "@/components/Sheet";
import { Latex } from "@/components/Latex";
import { HintGuide } from "@/components/HintGuide";
import { CasePicker } from "@/components/CasePicker";
import { binomialTail, binomialCdf, binomialPmf } from "@/lib/stats";
import { BinomialChart } from "@/components/BinomialChart";

type Tail = "right" | "left" | "two";
type CaseId = "coin" | "quiz" | "lulus" | "defect" | "telat" | "vote";

const CASES: Record<
  CaseId,
  {
    label: string;
    title: string;
    description: string;
    n: number;
    p0: number;
    xObs: number;
    c: number;
    p1: number;
    tail: Tail;
  }
> = {
  coin: {
    label: "Koin",
    title: "Lempar Koin Kelas",
    description:
      "Siswa melempar koin 20 kali. Uji apakah peluang muncul angka lebih dari 50%.",
    n: 20,
    p0: 0.5,
    xObs: 14,
    c: 12,
    p1: 0.65,
    tail: "right",
  },
  quiz: {
    label: "Kuis",
    title: "Kelulusan Kuis Matematika",
    description:
      "Dari 30 siswa, diuji apakah proporsi lulus kuis lebih dari 60% setelah latihan.",
    n: 30,
    p0: 0.6,
    xObs: 22,
    c: 20,
    p1: 0.75,
    tail: "right",
  },
  lulus: {
    label: "Kelulusan",
    title: "Lulus KKM Matematika",
    description:
      "Guru ingin cek apakah proporsi siswa yang lulus KKM lebih dari 70%.",
    n: 40,
    p0: 0.7,
    xObs: 32,
    c: 30,
    p1: 0.8,
    tail: "right",
  },
  defect: {
    label: "Produk",
    title: "Produk Cacat Menurun",
    description:
      "Diuji apakah proporsi produk cacat sudah turun di bawah 10%.",
    n: 50,
    p0: 0.1,
    xObs: 2,
    c: 4,
    p1: 0.04,
    tail: "left",
  },
  telat: {
    label: "Kehadiran",
    title: "Siswa Terlambat Berkurang",
    description:
      "Sekolah ingin cek apakah proporsi siswa terlambat turun di bawah 15%.",
    n: 60,
    p0: 0.15,
    xObs: 6,
    c: 10,
    p1: 0.08,
    tail: "left",
  },
  vote: {
    label: "Voting",
    title: "Voting Ketua Kelas",
    description:
      "Apakah kandidat A mendapat dukungan lebih dari 50% suara?",
    n: 36,
    p0: 0.5,
    xObs: 23,
    c: 20,
    p1: 0.62,
    tail: "right",
  },
};

export default function BinomialTestPage() {
  const initial = CASES.coin;

  const [caseId, setCaseId] = useState<CaseId>("coin");
  const [n, setN] = useState(initial.n);
  const [p0, setP0] = useState(initial.p0);
  const [xObs, setXObs] = useState(initial.xObs);
  const [c, setC] = useState(initial.c);
  const [p1, setP1] = useState(initial.p1);
  const [tail, setTail] = useState<Tail>(initial.tail);
  const [open, setOpen] = useState(false);
  const [introOpen, setIntroOpen] = useState(false);

  const activeCase = CASES[caseId];

  useEffect(() => {
    const seen = window.localStorage.getItem("htl-binomial-intro-seen");
    if (!seen) setIntroOpen(true);
  }, []);

  const closeIntro = () => {
    window.localStorage.setItem("htl-binomial-intro-seen", "1");
    setIntroOpen(false);
  };

  const applyCase = (nextId: CaseId) => {
    const preset = CASES[nextId];
    setCaseId(nextId);
    setN(preset.n);
    setP0(preset.p0);
    setXObs(preset.xObs);
    setC(preset.c);
    setP1(preset.p1);
    setTail(preset.tail);
  };

  const alpha = useMemo(() => {
    if (tail === "right") return binomialTail({ n, p: p0, c, tail: "right" });
    if (tail === "left") return binomialCdf({ n, p: p0, k: c - 1 });
    return Number.NaN;
  }, [n, p0, c, tail]);

  const beta = useMemo(() => {
    if (tail === "right") return binomialCdf({ n, p: p1, k: c });
    if (tail === "left") return 1 - binomialCdf({ n, p: p1, k: c - 1 });
    return Number.NaN;
  }, [n, p1, c, tail]);

  const power = useMemo(() => (Number.isFinite(beta) ? 1 - beta : Number.NaN), [beta]);

  const pValue = useMemo(() => {
    const x = Math.max(0, Math.min(n, Math.round(xObs)));
    if (tail === "right") return binomialTail({ n, p: p0, c: x - 1, tail: "right" });
    if (tail === "left") return binomialCdf({ n, p: p0, k: x });

    const px = binomialPmf(n, p0, x);
    let sum = 0;
    for (let k = 0; k <= n; k++) {
      const pk = binomialPmf(n, p0, k);
      if (pk <= px + 1e-12) sum += pk;
    }
    return Math.min(1, sum);
  }, [n, p0, xObs, tail]);

  const decision = useMemo(() => {
    const x = Math.round(xObs);
    if (tail === "right") return x > c ? "Tolak H0" : "Gagal menolak H0";
    if (tail === "left") return x < c ? "Tolak H0" : "Gagal menolak H0";
    return pValue < 0.05 ? "Tolak H0" : "Gagal menolak H0";
  }, [xObs, c, tail, pValue]);

  const metric = (value: number) => (Number.isFinite(value) ? value.toFixed(4) : "-");

  const alphaLabel =
    tail === "right"
      ? "alpha (rule X > c)"
      : tail === "left"
        ? "alpha (rule X < c)"
        : "alpha (gunakan p-value)";

  const betaLabel =
    tail === "right"
      ? "beta (p1, rule X <= c)"
      : tail === "left"
        ? "beta (p1, rule X >= c)"
        : "beta (tidak ditampilkan)";

  return (
    <div className="px-4 pt-6">
      <LargeTitle title="Binomial Test" subtitle="Study case SMA: lempar koin dan kuis matematika." />
      <HintGuide
        items={[
          {
            name: "n",
            meaning: "Jumlah percobaan. Contoh n=20 artinya ada 20 lemparan/20 siswa.",
            higher: "Data lebih banyak, hasil uji biasanya lebih stabil.",
            lower: "Data lebih sedikit, hasil lebih mudah berubah karena variasi.",
          },
          {
            name: "p0",
            meaning: "Nilai acuan di H0. Ini patokan awal yang ingin diuji.",
            higher: "Acuan makin ketat untuk kasus peluang tinggi.",
            lower: "Acuan lebih longgar, lebih mudah terlihat di atas patokan.",
          },
          {
            name: "x (observasi)",
            meaning: "Jumlah kejadian sukses yang benar-benar kamu lihat di data.",
            higher: "Makin mendukung hipotesis kanan (p > p0).",
            lower: "Makin tidak mendukung hipotesis kanan.",
          },
          {
            name: "c (critical)",
            meaning: "Batas keputusan. Untuk right tail, tolak H0 jika X > c.",
            higher: "Lebih sulit menolak H0.",
            lower: "Lebih mudah menolak H0.",
          },
          {
            name: "p1 (untuk beta)",
            meaning: "Nilai alternatif saat menghitung beta/power.",
            higher: "Kalau jauh dari p0, power biasanya naik.",
            lower: "Kalau dekat p0, power biasanya turun.",
          },
          {
            name: "Output: Tolak/Gagal menolak H0",
            meaning: "Ringkasan keputusan berdasarkan aturan batas atau p-value.",
          },
          {
            name: "alpha",
            meaning: "Risiko salah tolak H0 padahal H0 benar (false alarm).",
            higher: "Lebih mudah tolak H0, tapi risiko salah naik.",
            lower: "Lebih ketat menolak H0, risiko salah turun.",
          },
          {
            name: "beta",
            meaning: "Risiko gagal menolak H0 padahal kondisi alternatif benar.",
            higher: "Uji kurang peka mendeteksi efek.",
            lower: "Uji lebih peka mendeteksi efek.",
          },
          {
            name: "power",
            meaning: "Kemampuan uji mendeteksi efek, yaitu 1 - beta.",
            higher: "Lebih kuat mendeteksi perbedaan.",
            lower: "Lebih mudah melewatkan efek yang sebenarnya ada.",
          },
          {
            name: "p-value",
            meaning: "Seberapa ekstrem data jika H0 dianggap benar.",
            higher: "Data masih cukup masuk akal di bawah H0.",
            lower: "Data makin tidak cocok dengan H0.",
          },
        ]}
      />

      <IOSSection title="Study Case SMA">
        <div className="grid gap-3">
          <CasePicker
            label="Pilih kasus"
            value={caseId}
            onChange={(v) => applyCase(v as CaseId)}
            options={(Object.keys(CASES) as CaseId[]).map((key) => ({
              value: key,
              label: `${CASES[key].label} - ${CASES[key].title}`,
            }))}
          />

          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">{activeCase.title}</div>
            <div className="mt-1 text-xs text-muted">{activeCase.description}</div>
            <div className="mt-2 text-xs text-muted tabular-nums">
              Default: n={n}, p0={p0}, x={xObs}, c={c}, p1={p1}
            </div>
            <button
              type="button"
              onClick={() => setIntroOpen(true)}
              className="mt-3 rounded-full bg-tint px-3 py-1.5 text-xs font-medium text-text shadow-ios-sm"
            >
              Lihat panduan singkat
            </button>
          </div>
        </div>
      </IOSSection>

      <IOSSection title="Hipotesis">
        <div className="grid gap-3">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium">Arah uji</div>
            <Segmented
              value={tail}
              onChange={(v) => setTail(v as Tail)}
              options={[
                { label: "Right", value: "right" },
                { label: "Left", value: "left" },
                { label: "Two", value: "two" },
              ]}
            />
          </div>

          <div className="rounded-ios bg-white/70 p-3 hairline border text-sm">
            <div className="text-muted">Model hipotesis:</div>
            <div className="mt-1">
              <Latex latex={"H_0: p = p_0"} /> dan{" "}
              <Latex latex={tail === "right" ? "H_1: p > p_0" : tail === "left" ? "H_1: p < p_0" : "H_1: p \\ne p_0"} />
            </div>
          </div>
        </div>
      </IOSSection>

      <IOSSection title="Input">
        <div className="grid grid-cols-2 gap-3">
          <NumberField label="n" value={n} step={1} min={1} onChange={(v) => setN(Math.round(v))} />
          <NumberField label="p0" value={p0} step={0.01} min={0.001} max={0.999} onChange={setP0} />
          <NumberField label="x (observasi)" value={xObs} step={1} min={0} max={n} onChange={(v) => setXObs(Math.round(v))} />
          <NumberField label="c (critical)" value={c} step={1} min={-1} max={n} onChange={(v) => setC(Math.round(v))} />
          <NumberField label="p1 (untuk beta)" value={p1} step={0.01} min={0.001} max={0.999} onChange={setP1} />
        </div>
      </IOSSection>

      <div className="mt-3 rounded-ios bg-card p-4 shadow-ios-sm hairline border">
        <div className="text-xs text-muted">Output</div>
        <div className="mt-1 text-2xl font-semibold">{decision}</div>

        <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="text-xs text-muted">{alphaLabel}</div>
            <div className="mt-1 font-semibold tabular-nums">{metric(alpha)}</div>
          </div>
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="text-xs text-muted">{betaLabel}</div>
            <div className="mt-1 font-semibold tabular-nums">{metric(beta)}</div>
          </div>
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="text-xs text-muted">Power</div>
            <div className="mt-1 font-semibold tabular-nums">{metric(power)}</div>
          </div>
        </div>

        <div className="mt-3 rounded-ios bg-white/70 p-3 hairline border">
          <div className="text-xs text-muted">p-value (berdasarkan x observasi)</div>
          <div className="mt-1 text-xl font-semibold tabular-nums">{pValue.toFixed(5)}</div>
        </div>

        <div className="mt-4">
          <BinomialChart n={n} p={p0} c={c} tail={tail} />
        </div>

        <button
          onClick={() => setOpen(true)}
          className="mt-4 w-full rounded-full bg-tint px-4 py-2 text-sm font-medium shadow-ios-sm"
        >
          Lihat Rumus
        </button>
      </div>

      <Sheet open={open} onClose={() => setOpen(false)} title="Rumus Binomial + alpha/beta/power">
        <div className="space-y-3 text-sm text-muted">
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">PMF</div>
            <div className="mt-2">
              <Latex block latex={"P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}"} />
            </div>
          </div>

          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">Type I error (alpha)</div>
            <div className="mt-2">
              {tail === "right" ? (
                <Latex block latex={"\\alpha = P(X>c\\mid p=p_0)=\\sum_{k=c+1}^{n}\\binom{n}{k}p_0^k(1-p_0)^{n-k}"} />
              ) : tail === "left" ? (
                <Latex block latex={"\\alpha = P(X<c\\mid p=p_0)=\\sum_{k=0}^{c-1}\\binom{n}{k}p_0^k(1-p_0)^{n-k}"} />
              ) : (
                <div className="text-xs">Untuk two-tailed, keputusan utama memakai p-value.</div>
              )}
            </div>
          </div>

          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">Type II error (beta) untuk p1</div>
            <div className="mt-2">
              {tail === "right" ? (
                <Latex block latex={"\\beta = P(X\\le c\\mid p=p_1)=\\sum_{k=0}^{c}\\binom{n}{k}p_1^k(1-p_1)^{n-k}"} />
              ) : tail === "left" ? (
                <Latex block latex={"\\beta = P(X\\ge c\\mid p=p_1)=\\sum_{k=c}^{n}\\binom{n}{k}p_1^k(1-p_1)^{n-k}"} />
              ) : (
                <div className="text-xs">Pada two-tailed sederhana ini, beta tidak ditampilkan.</div>
              )}
            </div>
          </div>

          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">Power</div>
            <div className="mt-2">
              {tail === "two" ? <div className="text-xs">Power tidak ditampilkan untuk mode two-tailed ini.</div> : <Latex block latex={"1-\\beta"} />}
            </div>
          </div>
        </div>
      </Sheet>

      <Sheet open={introOpen} onClose={closeIntro} title="Panduan Study Case">
        <div className="space-y-3 text-sm text-muted">
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">Tujuan</div>
            <div className="mt-1 text-xs">
              Kamu mengecek apakah proporsi kejadian (misalnya sisi angka koin) lebih besar
              dari nilai acuan p0.
            </div>
          </div>
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">Langkah cepat</div>
            <div className="mt-1 text-xs">
              1) Pilih study case. 2) Cek n, p0, x observasi. 3) Bandingkan keputusan dan p-value.
            </div>
          </div>
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">Tips baca hasil</div>
            <div className="mt-1 text-xs">
              Jika p-value kecil, data makin tidak konsisten dengan H0. Lihat juga area kritis di chart.
            </div>
          </div>
        </div>
      </Sheet>

      <div className="h-10" />
    </div>
  );
}
