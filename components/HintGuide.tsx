"use client";

import { HelpCircle } from "lucide-react";

type HintItem = {
  name: string;
  meaning: string;
  higher?: string;
  lower?: string;
};

export function HintGuide({
  title = "Acuan Singkat (klik untuk lihat)",
  items,
}: {
  title?: string;
  items: HintItem[];
}) {
  return (
    <details className="mt-3 rounded-ios bg-card p-3 shadow-ios-sm hairline border group">
      <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-text">
        <HelpCircle size={15} className="text-muted" />
        {title}
      </summary>
      <div className="mt-3 space-y-2">
        {items.map((item) => (
          <details key={item.name} className="rounded-2xl bg-white/70 px-3 py-2 hairline border">
            <summary className="cursor-pointer list-none text-sm font-medium text-text">
              {item.name}
            </summary>
            <div className="mt-2 text-xs text-muted leading-relaxed">
              <div>{item.meaning}</div>
              {item.higher ? <div className="mt-1">Jika lebih besar: {item.higher}</div> : null}
              {item.lower ? <div className="mt-1">Jika lebih kecil: {item.lower}</div> : null}
            </div>
          </details>
        ))}
      </div>
    </details>
  );
}
