import clsx from "clsx";

export function Screen({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto min-h-screen w-full max-w-[430px]">
      {children}
    </div>
  );
}

export function LargeTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-2">
      <div className="text-4xl font-semibold tracking-tight">{title}</div>
      {subtitle ? (
        <div className="mt-2 text-sm text-muted">{subtitle}</div>
      ) : null}
    </div>
  );
}

export function Divider({ className }: { className?: string }) {
  return <div className={clsx("my-3 h-px w-full hairline border-t", className)} />;
}
