"use client";

type Option = {
  value: string;
  label: string;
};

export function CasePicker({
  label = "Pilih study case",
  value,
  onChange,
  options,
}: {
  label?: string;
  value: string;
  onChange: (v: string) => void;
  options: Option[];
}) {
  return (
    <label className="block">
      <div className="mb-1 text-xs font-semibold text-muted">{label}</div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border hairline bg-white/80 px-3 py-2 text-sm outline-none"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}
