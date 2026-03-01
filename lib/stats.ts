import { jStat } from "jstat";
import type { PlotPoint } from "@/components/DistributionPlot";

export function clamp(x: number, a: number, b: number) {
  return Math.max(a, Math.min(b, x));
}

/** Stable-ish binomial PMF using log-gamma via jStat */
export function binomialPmf(n: number, p: number, k: number) {
  const nn = Math.max(0, Math.round(n));
  const kk = Math.max(0, Math.min(nn, Math.round(k)));
  const pp = clamp(p, 1e-12, 1 - 1e-12);
  // log C(n,k) + k log p + (n-k) log(1-p)
  const logC =
    jStat.gammaln(nn + 1) - jStat.gammaln(kk + 1) - jStat.gammaln(nn - kk + 1);
  const out = Math.exp(logC + kk * Math.log(pp) + (nn - kk) * Math.log(1 - pp));
  return out;
}

export function binomialCdf({ n, p, k }: { n: number; p: number; k: number }) {
  const nn = Math.max(0, Math.round(n));
  const kk = Math.round(k);
  let s = 0;
  for (let i = 0; i <= Math.min(nn, kk); i++) s += binomialPmf(nn, p, i);
  return Math.min(1, Math.max(0, s));
}

export function binomialTail({
  n,
  p,
  c,
  tail,
}: {
  n: number;
  p: number;
  c: number;
  tail: "right" | "left";
}) {
  const nn = Math.max(0, Math.round(n));
  const cc = Math.round(c);
  if (tail === "right") {
    // P(X>c)
    let s = 0;
    for (let k = cc + 1; k <= nn; k++) s += binomialPmf(nn, p, k);
    return Math.min(1, Math.max(0, s));
  }
  // left: P(X<c)
  let s = 0;
  for (let k = 0; k <= Math.min(nn, cc - 1); k++) s += binomialPmf(nn, p, k);
  return Math.min(1, Math.max(0, s));
}

export function invZ(q: number) {
  return jStat.normal.inv(clamp(q, 1e-12, 1 - 1e-12), 0, 1);
}

export function pValueForZ({ stat, tail }: { stat: number; tail: "two" | "left" | "right" }) {
  const F = jStat.normal.cdf(stat, 0, 1);
  if (tail === "left") return F;
  if (tail === "right") return 1 - F;
  return 2 * Math.min(F, 1 - F);
}

export function pValueForT({
  stat,
  tail,
  df,
}: {
  stat: number;
  tail: "two" | "left" | "right";
  df: number;
}) {
  const d = Math.max(1, df);
  const F = jStat.studentt.cdf(stat, d);
  if (tail === "left") return F;
  if (tail === "right") return 1 - F;
  return 2 * Math.min(F, 1 - F);
}

export function pValueForStat({
  dist,
  tail,
  stat,
  df,
}: {
  dist: "normal" | "t";
  tail: "two" | "left" | "right";
  stat: number;
  df: number;
}) {
  return dist === "normal"
    ? pValueForZ({ stat, tail })
    : pValueForT({ stat, tail, df: Math.max(2, df) });
}

export function sampleSizeForMean({
  zAlpha,
  zBeta,
  sigma,
  delta,
}: {
  zAlpha: number;
  zBeta: number;
  sigma: number;
  delta: number;
}) {
  const s = Math.max(1e-9, sigma);
  const d = Math.max(1e-9, delta);
  const n = ((zAlpha + zBeta) ** 2 * s ** 2) / (d ** 2);
  return Math.max(2, Math.ceil(n));
}

export function twoSampleStats({
  method,
  n1,
  x1,
  s1,
  n2,
  x2,
  s2,
  d0,
}: {
  method: "welch" | "pooled";
  n1: number;
  x1: number;
  s1: number;
  n2: number;
  x2: number;
  s2: number;
  d0: number;
}) {
  const N1 = Math.max(2, Math.round(n1));
  const N2 = Math.max(2, Math.round(n2));
  const S1 = Math.max(1e-9, s1);
  const S2 = Math.max(1e-9, s2);

  if (method === "pooled") {
    const sp2 = (((N1 - 1) * S1 ** 2) + ((N2 - 1) * S2 ** 2)) / (N1 + N2 - 2);
    const sp = Math.sqrt(Math.max(1e-12, sp2));
    const denom = sp * Math.sqrt(1 / N1 + 1 / N2);
    const t = denom === 0 ? 0 : ((x1 - x2) - d0) / denom;
    const df = N1 + N2 - 2;
    return { t, df };
  }

  // Welch
  const v1 = (S1 ** 2) / N1;
  const v2 = (S2 ** 2) / N2;
  const denom = Math.sqrt(v1 + v2);
  const t = denom === 0 ? 0 : ((x1 - x2) - d0) / denom;

  const num = (v1 + v2) ** 2;
  const den = (v1 ** 2) / (N1 - 1) + (v2 ** 2) / (N2 - 1);
  const df = den === 0 ? (N1 + N2 - 2) : num / den;
  return { t, df: Math.max(1, df) };
}

function pdf(dist: "normal" | "t", x: number, df: number) {
  if (dist === "normal") return jStat.normal.pdf(x, 0, 1);
  return jStat.studentt.pdf(x, Math.max(2, df));
}

export function buildPlotData({
  dist,
  df,
  stat,
  tail,
}: {
  dist: "normal" | "t";
  df: number;
  stat: number;
  tail: "two" | "left" | "right";
}): PlotPoint[] {
  const range = 4;
  const step = 0.05;
  const points: PlotPoint[] = [];
  const s = stat;

  for (let x = -range; x <= range + 1e-9; x += step) {
    const y = pdf(dist, x, df);
    let shade = false;
    if (tail === "right") shade = x >= s;
    else if (tail === "left") shade = x <= s;
    else shade = Math.abs(x) >= Math.abs(s);
    points.push({ x, y, shade });
  }
  return points;
}
