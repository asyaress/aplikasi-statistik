"use client";

import { LargeTitle } from "@/components/Screen";
import { IOSSection } from "@/components/IOSSection";
import { Latex } from "@/components/Latex";

export default function LibraryPage() {
  return (
    <div className="px-4 pt-6">
      <LargeTitle title="Library" subtitle="Rumus ringkas dan definisi konsep inti." />

      <IOSSection title="Konsep inti">
        <div className="space-y-3 text-sm text-muted">
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">Type I Error (alpha)</div>
            <div className="mt-1 text-xs">Menolak H0 padahal H0 benar.</div>
          </div>
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">Type II Error (beta)</div>
            <div className="mt-1 text-xs">Gagal menolak H0 padahal H1 benar.</div>
          </div>
          <div className="rounded-ios bg-white/70 p-3 hairline border">
            <div className="font-medium text-text">Power</div>
            <div className="mt-1 text-xs">Power = 1 - beta (kemampuan uji mendeteksi efek).</div>
          </div>
        </div>
      </IOSSection>

      <IOSSection title="Z-test (sigma diketahui)">
        <div className="rounded-ios bg-white/70 p-3 hairline border">
          <Latex block latex={"Z = \\frac{\\bar{x}-\\mu_0}{\\sigma/\\sqrt{n}}"} />
        </div>
      </IOSSection>

      <IOSSection title="t-test (sigma tidak diketahui)">
        <div className="rounded-ios bg-white/70 p-3 hairline border">
          <Latex block latex={"t = \\frac{\\bar{x}-\\mu_0}{s/\\sqrt{n}},\\quad df=n-1"} />
        </div>
      </IOSSection>

      <IOSSection title="Two-sample (Welch)">
        <div className="rounded-ios bg-white/70 p-3 hairline border">
          <Latex block latex={"t' = \\frac{(\\bar{x}_1-\\bar{x}_2)-d_0}{\\sqrt{\\frac{s_1^2}{n_1}+\\frac{s_2^2}{n_2}}}"} />
          <div className="mt-2 text-xs text-muted">
            df dihitung dengan aproksimasi Welch-Satterthwaite.
          </div>
        </div>
      </IOSSection>

      <IOSSection title="Binomial (proporsi)">
        <div className="rounded-ios bg-white/70 p-3 hairline border">
          <Latex block latex={"P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}"} />
        </div>
      </IOSSection>

      <div className="h-10" />
    </div>
  );
}
