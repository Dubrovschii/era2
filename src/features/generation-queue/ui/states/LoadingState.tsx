function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 px-4 py-3 rounded-xl border border-[var(--era-line)] bg-[var(--era-bg1)]">
      <div className="w-9 h-9 rounded-lg bg-[var(--era-bg3)] animate-pulse shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-3 rounded bg-[var(--era-bg3)] animate-pulse w-3/4" />
        <div className="h-2.5 rounded bg-[var(--era-bg3)] animate-pulse w-1/3" />
      </div>
      <div className="h-5 w-16 rounded-full bg-[var(--era-bg3)] animate-pulse shrink-0" />
    </div>
  );
}

export function LoadingState() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 6 }).map((_, i) => (
        <SkeletonRow key={i} />
      ))}
    </div>
  );
}
