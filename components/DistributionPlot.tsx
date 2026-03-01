"use client";

import { motion } from "framer-motion";

export type PlotPoint = { x: number; y: number; shade?: boolean };

export function DistributionPlot({ data }: { data: PlotPoint[] }) {
  // Simple responsive SVG plot (no heavy chart deps)
  const width = 360;
  const height = 160;
  const padX = 12;
  const padY = 10;

  const xs = data.map((d) => d.x);
  const ys = data.map((d) => d.y);

  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  const yMax = Math.max(...ys);

  const sx = (x: number) => padX + ((x - xMin) / (xMax - xMin)) * (width - padX * 2);
  const sy = (y: number) => height - padY - (y / yMax) * (height - padY * 2);

  const line = data
    .map((d, i) => `${i === 0 ? "M" : "L"} ${sx(d.x).toFixed(2)} ${sy(d.y).toFixed(2)}`)
    .join(" ");

  // Shaded polygon under curve for points with shade=true
  const shaded = data.filter((d) => d.shade);
  let shadePath = "";
  if (shaded.length >= 2) {
    const first = shaded[0];
    const last = shaded[shaded.length - 1];
    const poly = [
      `M ${sx(first.x).toFixed(2)} ${sy(0).toFixed(2)}`,
      ...shaded.map((d) => `L ${sx(d.x).toFixed(2)} ${sy(d.y).toFixed(2)}`),
      `L ${sx(last.x).toFixed(2)} ${sy(0).toFixed(2)}`,
      "Z",
    ].join(" ");
    shadePath = poly;
  }

  return (
    <div className="w-full overflow-hidden rounded-ios bg-white/70 p-3 hairline border">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-[160px] w-full">
        {shadePath ? (
          <motion.path
            d={shadePath}
            fill="rgba(140,160,80,0.35)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
          />
        ) : null}
        <path d={line} fill="none" stroke="rgba(20,20,20,0.75)" strokeWidth="2" />
        <line x1={padX} y1={height - padY} x2={width - padX} y2={height - padY} stroke="rgba(20,20,20,0.18)" />
      </svg>
    </div>
  );
}
