"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Crown, Medal, Filter } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { mockLeaderboard } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const colleges = ["All colleges", "State Tech University", "Metro College"];
const departments = ["All departments", "CS", "IT", "ECE"];
const years = ["All years", "2nd Year", "3rd Year", "4th Year"];

export default function LeaderboardPage() {
  const [college, setCollege] = useState(colleges[0]);
  const [dept, setDept] = useState(departments[0]);
  const [year, setYear] = useState(years[0]);

  const filtered = useMemo(() => {
    return mockLeaderboard.filter((row) => {
      if (college !== colleges[0] && row.college !== college) return false;
      if (dept !== departments[0] && row.department !== dept) return false;
      if (year !== years[0] && row.year !== year) return false;
      return true;
    });
  }, [college, dept, year]);

  const ranked = filtered.map((row, i) => ({ ...row, displayRank: i + 1 }));
  const top3 = ranked.slice(0, 3);
  const rest = ranked.slice(3);
  const current = ranked.find((r) => r.isCurrentUser);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="gradient-text">Leaderboard</span>
        </h1>
        <p className="mt-2 max-w-2xl text-muted">
          Ranked by readiness score, tasks completed, and consistency streak. Filters are frontend-only for
          this demo.
        </p>
      </div>

      <GlassCard className="border border-[var(--border)]">
        <div className="mb-4 flex items-center gap-2 text-sm font-medium text-muted">
          <Filter className="h-4 w-4" />
          Filters
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="flex flex-col gap-1.5 text-xs font-medium text-muted">
            College
            <select
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              className="rounded-xl border border-[var(--border)] bg-white/60 px-3 py-2.5 text-sm text-foreground dark:bg-slate-950/40"
            >
              {colleges.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-medium text-muted">
            Department
            <select
              value={dept}
              onChange={(e) => setDept(e.target.value)}
              className="rounded-xl border border-[var(--border)] bg-white/60 px-3 py-2.5 text-sm text-foreground dark:bg-slate-950/40"
            >
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-medium text-muted">
            Year
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="rounded-xl border border-[var(--border)] bg-white/60 px-3 py-2.5 text-sm text-foreground dark:bg-slate-950/40"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </label>
        </div>
      </GlassCard>

      <div className="grid gap-4 md:grid-cols-3">
        {top3.map((row, i) => {
          const medals = [
            { icon: Crown, ring: "from-amber-400 to-yellow-600", label: "Gold" },
            { icon: Medal, ring: "from-slate-300 to-slate-500", label: "Silver" },
            { icon: Medal, ring: "from-amber-700 to-orange-800", label: "Bronze" },
          ];
          const M = medals[i];
          return (
            <motion.div
              key={row.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <GlassCard
                className={cn(
                  "relative overflow-hidden border border-[var(--border)] text-center",
                  row.isCurrentUser && "ring-2 ring-cyan-500/40",
                )}
              >
                <div
                  className={cn(
                    "mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br shadow-lg",
                    M.ring,
                  )}
                >
                  <M.icon className="h-8 w-8 text-white" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">{M.label}</p>
                <h2 className="mt-1 text-lg font-bold">{row.name}</h2>
                <p className="text-sm text-muted">
                  #{row.displayRank} · {row.college.split(" ")[0]}…
                </p>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                  <div>
                    <p className="font-bold text-lg tabular-nums">{row.readiness}</p>
                    <p className="text-muted">Score</p>
                  </div>
                  <div>
                    <p className="font-bold text-lg tabular-nums">{row.tasksDone}</p>
                    <p className="text-muted">Tasks</p>
                  </div>
                  <div>
                    <p className="font-bold text-lg tabular-nums">{row.streak}</p>
                    <p className="text-muted">Streak</p>
                  </div>
                </div>
                {row.badges.length > 0 && (
                  <div className="mt-4 flex flex-wrap justify-center gap-1">
                    {row.badges.map((b) => (
                      <span
                        key={b}
                        className="rounded-full bg-white/50 px-2 py-0.5 text-xs dark:bg-slate-900/50"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                )}
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      {current && current.displayRank > 3 && (
        <GlassCard className="flex flex-col gap-2 border border-cyan-500/30 bg-cyan-500/5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium">
            <span className="text-muted">You are</span> #{current.displayRank}{" "}
            <span className="text-muted">in this filter — keep shipping tasks to climb.</span>
          </p>
          <div className="flex flex-wrap gap-1">
            {current.badges.map((b) => (
              <span key={b} className="rounded-full bg-white/60 px-2 py-0.5 text-xs dark:bg-slate-900/60">
                {b}
              </span>
            ))}
          </div>
        </GlassCard>
      )}

      <GlassCard className="border border-[var(--border)] p-0 overflow-hidden">
        <div className="border-b border-[var(--border)] px-5 py-3 text-sm font-semibold">
          Full rankings
        </div>
        <ul className="divide-y divide-[var(--border)]">
          {rest.map((row) => (
            <li
              key={row.name}
              className={cn(
                "flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm",
                row.isCurrentUser && "bg-cyan-500/5",
              )}
            >
              <div className="flex items-center gap-3">
                <span className="w-8 font-mono text-muted">#{row.displayRank}</span>
                <div>
                  <p className="font-medium">{row.name}</p>
                  <p className="text-xs text-muted">
                    {row.department} · {row.year}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                <span className="tabular-nums">
                  <strong>{row.readiness}</strong> readiness
                </span>
                <span className="tabular-nums text-muted">{row.tasksDone} tasks</span>
                <span className="tabular-nums text-muted">{row.streak} streak</span>
                <div className="flex gap-1">
                  {row.badges.map((b) => (
                    <span key={b}>{b}</span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </GlassCard>

      <div className="rounded-2xl border border-dashed border-[var(--border)] p-6 text-center text-sm text-muted">
        Badges: 🔥 Consistent (streak), 🧠 Fast Learner (velocity), 🚀 Top Performer (top tier score).
      </div>
    </div>
  );
}
