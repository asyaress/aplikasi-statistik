import { LargeTitle } from "@/components/Screen";
import { IOSCard } from "@/components/IOSCard";

const items = [
  { title: "Binomial Test (Proporsi)", desc: "Study case SMA: lempar koin dan kuis matematika.", href: "/tests/binomial", badge: "Very Easy" },
  { title: "One-Sample Mean (Z / t)", desc: "Uji rata-rata 1 sampel (σ diketahui / tidak).", href: "/tests/one-mean", badge: "Easy" },
  { title: "Two-Sample Mean (Welch / Pooled)", desc: "Bandingkan dua rata-rata (independen).", href: "/tests/two-mean", badge: "Intermediate" },
  { title: "Paired t-test (Before-After)", desc: "Uji rata-rata selisih pasangan.", href: "/tests/paired", badge: "Easy" },
];

export default function TestsPage() {
  return (
    <div className="px-4 pt-6">
      <LargeTitle title="Tests" subtitle="Pilih modul uji + studi kasus yang sederhana." />
      <div className="mt-4 grid gap-3">
        {items.map((it) => (
          <IOSCard key={it.href} href={it.href} title={it.title} subtitle={it.desc} badge={it.badge} />
        ))}
      </div>
      <div className="h-10" />
    </div>
  );
}
