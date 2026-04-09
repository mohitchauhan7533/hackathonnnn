import { GlassCard } from "@/components/ui/glass-card";

function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-slate-200/80 dark:bg-slate-800/80 ${className ?? ""}`}
    />
  );
}

export default function DashboardLoading() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:justify-between">
        <div className="flex-1 space-y-3">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-10 w-3/4 max-w-md" />
          <Skeleton className="h-4 w-full max-w-lg" />
        </div>
        <GlassCard className="h-64 w-full max-w-[260px] border border-[var(--border)]">
          <Skeleton className="mx-auto mt-4 h-40 w-40 rounded-full" />
        </GlassCard>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <GlassCard key={i} className="h-56 border border-[var(--border)]">
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="mt-6 h-12 w-1/2" />
            <Skeleton className="mt-4 h-4 w-full" />
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
