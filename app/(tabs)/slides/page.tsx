"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Presentation, ArrowRight } from "lucide-react";
import { LargeTitle } from "@/components/Screen";
import { Latex } from "@/components/Latex";

type Slide = {
  title: string;
  summary: string;
  talkPoints: string[];
  quickPrompt: string;
  formula?: string;
  formulaNote?: string;
  links: { label: string; href: string }[];
};

const slides: Slide[] = [
  {
    title: "Slide 1 • H0 dan H1",
    summary:
      "Mulai dari H0 sebagai patokan awal. H1 adalah dugaan ada perubahan atau perbedaan.",
    talkPoints: [
      "Kalau bukti dari data kuat, kita reject H0.",
      "Kalau bukti belum cukup, kita fail to reject H0.",
      "Fail to reject bukan berarti H0 pasti benar, hanya datanya belum cukup kuat.",
    ],
    quickPrompt: "Refleksi pendengar: “Data ini sudah cukup kuat untuk membantah patokan awal, atau belum?”",
    links: [
      { label: "Coba Binomial", href: "/tests/binomial" },
      { label: "Coba One-Sample Mean", href: "/tests/one-mean" },
    ],
  },
  {
    title: "Slide 2 • Arah Uji",
    summary:
      "One-tailed dipakai saat arah perubahannya jelas. Two-tailed dipakai saat hanya ingin cek beda atau tidak.",
    talkPoints: [
      "One-tailed contoh: lebih cepat, lebih tinggi, lebih kecil.",
      "Two-tailed contoh: sekadar berbeda dari target.",
      "Arah uji ditentukan oleh H1.",
    ],
    quickPrompt: "Refleksi pendengar: “Jika hanya peduli naik, ini one-tailed atau two-tailed?”",
    links: [
      { label: "Lihat Visualizer", href: "/visualizer" },
      { label: "Uji One-Sample", href: "/tests/one-mean" },
    ],
  },
  {
    title: "Slide 3 • p-value",
    summary:
      "p-value mengukur seberapa jarang data yang kita dapat jika H0 benar.",
    talkPoints: [
      "p-value kecil: data sulit dijelaskan dengan H0, cenderung reject H0.",
      "p-value besar: data masih masuk akal jika H0 benar.",
      "p-value bukan peluang H0 benar.",
    ],
    quickPrompt: "Refleksi pendengar: “Jika p-value = 0.03 dan alpha = 0.05, keputusan apa?”",
    formula: "p\\text{-value} < \\alpha \\Rightarrow \\text{reject } H_0",
    formulaNote: "Ini aturan keputusan paling praktis di kelas.",
    links: [
      { label: "Latihan p-value", href: "/visualizer" },
      { label: "Contoh Binomial", href: "/tests/binomial" },
    ],
  },
  {
    title: "Slide 4 • Uji Rata-rata 1 Kelompok",
    summary:
      "Dipakai saat cek apakah rata-rata satu proses sama dengan target atau tidak.",
    talkPoints: [
      "Di praktik nyata, biasanya pakai t-test karena sigma populasi tidak diketahui.",
      "Output utama yang dilaporkan: t, df, dan p-value.",
      "Jika p-value kecil, data sulit terjadi kalau rata-rata sama dengan target.",
    ],
    quickPrompt: "Refleksi pendengar: “Target 10 menit, rata-rata sampel 8.9 menit. Apa langkah analisis berikutnya?”",
    formula: "t = \\frac{\\bar{x}-\\mu_0}{s/\\sqrt{n}},\\quad df=n-1",
    formulaNote: "Rumus inti one-sample t-test.",
    links: [{ label: "Buka One-Sample Mean", href: "/tests/one-mean" }],
  },
  {
    title: "Slide 5 • Ukuran Sampel, Power, dan Boxplot",
    summary:
      "Perbedaan kecil butuh n lebih besar agar uji lebih peka. Boxplot membantu melihat sebaran antar grup.",
    talkPoints: [
      "Power = peluang menangkap efek saat efek memang ada.",
      "Semakin kecil efek yang mau dideteksi, n biasanya makin besar.",
      "Boxplot membantu membaca median, sebaran, dan outlier secara cepat.",
    ],
    quickPrompt: "Refleksi pendengar: “Jika ingin mendeteksi perubahan kecil, n sebaiknya naik atau turun?”",
    links: [
      { label: "Hitung Sample Size", href: "/sample-size" },
      { label: "Lihat Two-Sample + Boxplot", href: "/tests/two-mean" },
    ],
  },
];

export default function SlidesPage() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const progress = ((index + 1) / slides.length) * 100;

  return (
    <div className="px-4 pt-6">
      <LargeTitle title="Mode Presentasi" subtitle="Mode pendengar: ringkasan materi Slide 1 sampai 5." />

      <div className="rounded-ios bg-card p-4 shadow-ios-sm hairline border">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-muted">
            <Presentation size={14} />
            Slide {index + 1} / {slides.length}
          </div>
          <div className="text-xs text-muted">Mode pendengar</div>
        </div>
        <div className="mt-3 h-2 w-full rounded-full bg-white/80">
          <div className="h-2 rounded-full bg-accent transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.22 }}
          className="mt-3 rounded-ios bg-card p-4 shadow-ios-sm hairline border"
        >
          <div className="text-xl font-semibold tracking-tight">{slide.title}</div>
          <div className="mt-2 text-sm text-muted">{slide.summary}</div>

          <div className="mt-4 rounded-ios bg-white/75 p-3 hairline border">
            <div className="text-xs font-semibold text-muted">Poin Utama untuk Pendengar</div>
            <div className="mt-2 space-y-2 text-sm text-text">
              {slide.talkPoints.map((point) => (
                <div key={point} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {slide.formula ? (
            <div className="mt-3 rounded-ios bg-white/75 p-3 hairline border">
              <div className="text-xs font-semibold text-muted">Rumus Inti</div>
              <div className="mt-2">
                <Latex block latex={slide.formula} />
              </div>
              {slide.formulaNote ? <div className="mt-2 text-xs text-muted">{slide.formulaNote}</div> : null}
            </div>
          ) : null}

          <div className="mt-3 rounded-ios bg-white/75 p-3 hairline border">
            <div className="text-xs font-semibold text-muted">Refleksi Pendengar</div>
            <div className="mt-1 text-sm">{slide.quickPrompt}</div>
          </div>

          <div className="mt-3 grid gap-2">
            {slide.links.map((lnk) => (
              <Link
                key={lnk.href}
                href={lnk.href}
                className="inline-flex items-center justify-between rounded-2xl bg-white/80 px-3 py-2 text-sm font-medium hairline border"
              >
                {lnk.label}
                <ArrowRight size={14} className="text-muted" />
              </Link>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setIndex((prev) => Math.max(0, prev - 1))}
          disabled={index === 0}
          className="inline-flex items-center justify-center gap-1 rounded-full bg-white/80 px-4 py-2 text-sm font-medium hairline border disabled:opacity-45"
        >
          <ChevronLeft size={16} />
          Sebelumnya
        </button>
        <button
          type="button"
          onClick={() => setIndex((prev) => Math.min(slides.length - 1, prev + 1))}
          disabled={index === slides.length - 1}
          className="inline-flex items-center justify-center gap-1 rounded-full bg-accent px-4 py-2 text-sm font-medium text-white disabled:opacity-45"
        >
          Berikutnya
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="h-10" />
    </div>
  );
}
