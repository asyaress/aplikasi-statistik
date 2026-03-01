"use client";

import clsx from "clsx";

export function Segmented({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { label: string; value: string }[];
}) {
  return (
    <div className="inline-flex rounded-2xl bg-white/70 p-1 hairline border">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            className={clsx(
              "rounded-2xl px-3 py-1.5 text-xs font-medium transition",
              active ? "bg-tint shadow-ios-sm" : "text-muted/80"
            )}
            type="button"
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
