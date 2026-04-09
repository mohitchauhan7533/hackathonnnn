"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, CheckCircle2, Circle } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { mockRoadmapWeeks } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function RoadmapPage() {
  const [open, setOpen] = useState<number | null>(1);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Your <span className="gradient-text">roadmap</span>
        </h1>
        <p className="mt-2 max-w-2xl text-muted">
          Weekly timeline with topics and tasks — expand each week to see details. Progress syncs when backend
          is connected.
        </p>
      </div>

      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-[1.35rem] top-4 bottom-4 w-px bg-gradient-to-b from-blue-500/50 via-violet-500/40 to-cyan-500/50 md:left-8" />
        <ul className="space-y-4">
          {mockRoadmapWeeks.map((week) => {
            const isOpen = open === week.week;
            return (
              <li key={week.week} className="relative pl-12 md:pl-16">
                <span className="absolute left-2 top-5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-blue-500/40 bg-[var(--background)] text-xs font-bold text-blue-600 dark:text-cyan-300 md:left-4 md:h-9 md:w-9 md:text-sm">
                  {week.week}
                </span>
                <GlassCard className="overflow-hidden border border-[var(--border)] p-0">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : week.week)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-900/[0.03] dark:hover:bg-white/[0.03]"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Week {week.week}
                      </p>
                      <h2 className="text-lg font-semibold">{week.title}</h2>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="hidden w-28 sm:block">
                        <div className="h-2 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800/80">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400"
                            initial={false}
                            animate={{ width: `${week.progress}%` }}
                            transition={{ type: "spring", stiffness: 120, damping: 20 }}
                          />
                        </div>
                        <p className="mt-1 text-right text-xs text-muted">{week.progress}%</p>
                      </div>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 shrink-0 text-muted transition-transform",
                          isOpen && "rotate-180",
                        )}
                      />
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] as const }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-5 border-t border-[var(--border)] px-5 py-5">
                          <div>
                            <h3 className="text-sm font-semibold text-muted">Topics</h3>
                            <ul className="mt-2 flex flex-wrap gap-2">
                              {week.topics.map((t) => (
                                <li
                                  key={t}
                                  className="rounded-lg bg-blue-500/10 px-3 py-1 text-sm dark:bg-cyan-500/10"
                                >
                                  {t}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h3 className="text-sm font-semibold text-muted">Tasks</h3>
                            <ul className="mt-2 space-y-2">
                              {week.tasks.map((task) => (
                                <li
                                  key={task.title}
                                  className="flex items-start gap-2 text-sm"
                                >
                                  {task.done ? (
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                                  ) : (
                                    <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                                  )}
                                  <span className={task.done ? "text-muted line-through" : ""}>
                                    {task.title}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="sm:hidden">
                            <div className="flex items-center justify-between text-xs text-muted">
                              <span>Progress</span>
                              <span>{week.progress}%</span>
                            </div>
                            <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800/80">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400"
                                style={{ width: `${week.progress}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </GlassCard>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
