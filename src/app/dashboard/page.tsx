import { GlassCard } from "@/components/ui/glass-card";
import { ReadinessRing } from "@/components/dashboard/readiness-ring";
import { ScoreSparkline } from "@/components/dashboard/score-sparkline";
import { mockUser, skillGaps } from "@/lib/mock-data";
import { Target, TrendingUp, Building2 } from "lucide-react";

function hourGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-medium text-muted">
            {hourGreeting()}, {mockUser.name.split(" ")[0]}
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
            Your placement <span className="gradient-text">command center</span>
          </h1>
          <p className="mt-2 max-w-xl text-muted">
            Readiness blends your skills, DSA level, project quality, and task completion — updated as you
            progress.
          </p>
        </div>
        <GlassCard className="flex shrink-0 flex-col items-center justify-center border border-[var(--border)] py-8 lg:min-w-[260px]">
          <ReadinessRing value={mockUser.readinessScore} size={220} />
          <p className="mt-2 text-center text-xs text-muted">Based on mock profile data</p>
        </GlassCard>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <GlassCard className="border border-[var(--border)] lg:col-span-1">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Resume score</h2>
            <TrendingUp className="h-5 w-5 text-emerald-500" />
          </div>
          <p className="mt-4 text-5xl font-bold tabular-nums">{mockUser.resumeScore}</p>
          <p className="mt-2 text-sm text-muted">
            Strong impact bullets. Next: quantify two more projects and add metrics.
          </p>
          <div className="mt-6">
            <ScoreSparkline />
            <p className="mt-2 text-center text-xs text-muted">Weekly trend (demo)</p>
          </div>
        </GlassCard>

        <GlassCard className="border border-[var(--border)] lg:col-span-1">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Skill gaps</h2>
            <Target className="h-5 w-5 text-violet-500" />
          </div>
          <ul className="mt-4 space-y-4">
            {skillGaps.map((g) => (
              <li
                key={g.skill}
                className="rounded-xl border border-[var(--border)] bg-white/30 px-4 py-3 dark:bg-slate-950/30"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium">{g.skill}</span>
                  <span
                    className={
                      g.priority === "high"
                        ? "rounded-full bg-red-500/15 px-2 py-0.5 text-xs font-medium text-red-600 dark:text-red-400"
                        : g.priority === "medium"
                          ? "rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-400"
                          : "rounded-full bg-slate-500/15 px-2 py-0.5 text-xs font-medium text-muted"
                    }
                  >
                    {g.priority}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted">{g.note}</p>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="border border-[var(--border)] lg:col-span-1">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Target companies</h2>
            <Building2 className="h-5 w-5 text-cyan-500" />
          </div>
          <p className="mt-3 text-sm text-muted">Aligned with your stack and roadmap focus.</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {mockUser.dreamCompanies.map((c) => (
              <li
                key={c}
                className="rounded-full border border-[var(--border)] bg-gradient-to-r from-blue-600/10 via-violet-600/10 to-cyan-500/10 px-4 py-1.5 text-sm font-medium"
              >
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-xl border border-dashed border-[var(--border)] p-4 text-center text-sm text-muted">
            Backend will match roles & openings to this list.
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
