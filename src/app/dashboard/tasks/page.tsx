"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Clock, Flame } from "lucide-react";
import { toast } from "sonner";
import { GlassCard } from "@/components/ui/glass-card";
import { mockTasks } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Task = (typeof mockTasks)[number];

const difficultyStyles = {
  Easy: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  Medium: "bg-amber-500/15 text-amber-800 dark:text-amber-400",
  Hard: "bg-rose-500/15 text-rose-700 dark:text-rose-400",
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  const { done, total, pct } = useMemo(() => {
    const d = tasks.filter((t) => t.completed).length;
    return { done: d, total: tasks.length, pct: Math.round((d / tasks.length) * 100) };
  }, [tasks]);

  function toggle(id: string) {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const next = !t.completed;
        if (next) toast.success("Task completed — nice streak building!");
        return { ...t, completed: next };
      }),
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Daily <span className="gradient-text">tasks</span>
          </h1>
          <p className="mt-2 max-w-xl text-muted">
            Check off tasks with a satisfying animation. Completion % feeds your readiness score on the backend.
          </p>
        </div>
        <GlassCard className="flex items-center gap-6 border border-[var(--border)] py-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Today</p>
            <p className="text-2xl font-bold tabular-nums">
              {done}/{total}
            </p>
          </div>
          <div className="h-10 w-px bg-[var(--border)]" />
          <div className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-orange-500" />
            <div>
              <p className="text-xs text-muted">Progress</p>
              <p className="text-lg font-semibold tabular-nums">{pct}%</p>
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="mb-2 h-3 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800/80">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 100, damping: 22 }}
        />
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {tasks.map((task) => (
            <motion.li
              key={task.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
            >
              <GlassCard
                className={cn(
                  "flex flex-col gap-4 border border-[var(--border)] transition-shadow",
                  task.completed && "opacity-75 ring-1 ring-emerald-500/20",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <h2
                    className={cn(
                      "text-base font-semibold leading-snug",
                      task.completed && "text-muted line-through",
                    )}
                  >
                    {task.title}
                  </h2>
                  <button
                    type="button"
                    onClick={() => toggle(task.id)}
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 transition-all",
                      task.completed
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : "border-[var(--border)] hover:border-blue-500/50 hover:bg-blue-500/5",
                    )}
                    aria-pressed={task.completed}
                    aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
                  >
                    <motion.span
                      initial={false}
                      animate={{ scale: task.completed ? [1, 1.2, 1] : 1 }}
                      transition={{ duration: 0.35 }}
                    >
                      {task.completed && <Check className="h-5 w-5" strokeWidth={3} />}
                    </motion.span>
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span
                    className={cn(
                      "rounded-lg px-2.5 py-1 text-xs font-semibold",
                      difficultyStyles[task.difficulty],
                    )}
                  >
                    {task.difficulty}
                  </span>
                  <span className="flex items-center gap-1 text-muted">
                    <Clock className="h-3.5 w-3.5" />
                    ~{task.estimateMin} min
                  </span>
                </div>
              </GlassCard>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
