import Link from "next/link";
import { ArrowRight, GraduationCap, Sparkles, Presentation } from "lucide-react";
import { IOSCard } from "@/components/IOSCard";

const quickCases = [
  { title: "Binomial • Lempar Koin SMA", desc: "Study case baru: cek apakah peluang muncul angka > 50%.", href: "/tests/binomial" },
  { title: "Mode Slide Pendengar", desc: "Ringkasan materi untuk yang menyimak presentasi.", href: "/slides" },
  { title: "One Mean • Pengiriman", desc: "Z/t-test: apakah rata-rata lebih cepat dari target.", href: "/tests/one-mean" },
  { title: "Two Mean • Kelas A vs B", desc: "Bandingkan dua rata-rata (Welch / pooled).", href: "/tests/two-mean" },
  { title: "Paired • Before-After", desc: "Paired t-test: sebelum vs sesudah.", href: "/tests/paired" },
  { title: "Sample Size", desc: "Cari n minimal untuk target power.", href: "/sample-size" },
];

export default function HomePage() {
  return (
    <div className="px-4 pt-6">
      <div className="relative overflow-hidden rounded-ios shadow-ios hairline border bg-card">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(145deg, rgba(240,220,192,0.75) 0%, rgba(240,240,200,0.72) 55%, rgba(255,255,255,0.88) 100%)",
          }}
        />
        <div className="absolute -top-16 -right-10 h-40 w-40 rounded-full bg-white/50 blur-2xl" />
        <div className="absolute -bottom-14 -left-12 h-44 w-44 rounded-full bg-[rgba(140,160,80,0.22)] blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-white/80" />

        <div className="relative p-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/75 px-3 py-1 text-xs font-medium text-muted">
            <Sparkles size={14} />
            Hypothesis Testing Lab
          </div>
          <div className="mt-3 text-3xl font-semibold tracking-tight leading-tight">
            Belajar uji hipotesis
            <br />
            lebih rapi dan visual.
          </div>
          <div className="mt-3 max-w-[42ch] text-sm text-muted">
            Simulasikan wilayah kritis, p-value, alpha-beta, power, dan efek ukuran sampel
            dalam tampilan yang lebih bersih.
          </div>

          <div className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-white/75 px-3 py-2 text-xs text-muted">
            <GraduationCap size={14} />
            Study case baru untuk siswa SMA sudah tersedia.
          </div>

          <div className="mt-5 flex gap-2">
            <Link
              href="/tests"
              className="inline-flex items-center gap-1 rounded-full bg-accent px-4 py-2 text-sm font-medium text-white shadow-ios-sm"
            >
              Mulai
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/library"
              className="rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-text shadow-ios-sm"
            >
              Rumus Ringkas
            </Link>
          </div>
          <Link
            href="/slides"
            className="mt-3 inline-flex items-center gap-1 rounded-full bg-white/85 px-4 py-2 text-sm font-medium text-text shadow-ios-sm"
          >
            <Presentation size={14} />
            Mode Slide Pendengar
          </Link>
        </div>
      </div>

      <div className="mt-8">
        <div className="text-2xl font-semibold tracking-tight">Quick Study Cases</div>
        <div className="mt-3 grid gap-3">
          {quickCases.map((c) => (
            <IOSCard key={c.href} href={c.href} title={c.title} subtitle={c.desc} />
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3">
        <div className="rounded-ios bg-card p-4 shadow-ios-sm hairline border">
          <div className="text-xs text-muted">Konsep</div>
          <div className="mt-1 font-semibold">alpha, beta, power</div>
          <div className="mt-1 text-xs text-muted">Geser slider untuk lihat trade-off langsung.</div>
        </div>
        <div className="rounded-ios bg-card p-4 shadow-ios-sm hairline border">
          <div className="text-xs text-muted">Visual</div>
          <div className="mt-1 font-semibold">P-value Area</div>
          <div className="mt-1 text-xs text-muted">Kurva & area p-value yang hidup.</div>
        </div>
      </div>

      <div className="h-6" />
    </div>
  );
}
