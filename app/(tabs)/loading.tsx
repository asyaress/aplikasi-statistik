export default function TabsLoading() {
  return (
    <div className="px-4 pt-6 animate-pulse">
      <div className="h-10 w-44 rounded-xl bg-[rgba(20,20,20,0.1)]" />
      <div className="mt-3 h-4 w-64 rounded-lg bg-[rgba(20,20,20,0.08)]" />

      <div className="mt-6 rounded-ios bg-card p-4 hairline border">
        <div className="h-4 w-24 rounded-lg bg-[rgba(20,20,20,0.1)]" />
        <div className="mt-3 h-10 rounded-xl bg-[rgba(20,20,20,0.08)]" />
        <div className="mt-2 h-10 rounded-xl bg-[rgba(20,20,20,0.08)]" />
      </div>

      <div className="mt-3 rounded-ios bg-card p-4 hairline border">
        <div className="h-4 w-20 rounded-lg bg-[rgba(20,20,20,0.1)]" />
        <div className="mt-3 h-28 rounded-xl bg-[rgba(20,20,20,0.08)]" />
      </div>
    </div>
  );
}
