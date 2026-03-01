export function IOSSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-4">
      <div className="mb-2 px-1 text-xs font-semibold tracking-wide text-muted/90">
        {title.toUpperCase()}
      </div>
      <div className="rounded-ios bg-card p-4 shadow-ios-sm hairline border">
        {children}
      </div>
    </div>
  );
}
