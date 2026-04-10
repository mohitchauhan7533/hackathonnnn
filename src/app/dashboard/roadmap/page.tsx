"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, CheckCircle2, Circle } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/utils";

type RoadmapItem = {
  id: string;
  title: string;
  description: string | null;
  week: number;
  status: string;
};

function progressFromStatus(status: string) {
  switch (status) {
    case "complete":
      return 100;
    case "active":
      return 60;
    default:
      return 20;
  }
}

export default function RoadmapPage() {
  const [roadmap, setRoadmap] = useState<RoadmapItem[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadRoadmap() {
      try {
        const response = await fetch("/api/roadmap");
        const json = await response.json();
        if (!response.ok) throw new Error(json?.error || "Unable to load roadmap");
        setRoadmap(json.roadmap ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load roadmap");
      } finally {
        setLoading(false);
      }
    }

    loadRoadmap();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Your <span className="gradient-text">roadmap</span>
        </h1>
        <p className="mt-2 max-w-2xl text-muted">
          Weekly timeline with topics and tasks — expand each week to see details. Progress syncs when backend is connected.
        </p>
      </div>

      {loading ? (
        <div className="rounded-3xl border border-[var(--border)] bg-white/70 p-8 text-center text-muted dark:bg-slate-950/50">
          Loading roadmap from the backend...
        </div>
      ) : error ? (
        <div className="rounded-3xl border border-rose-500/20 bg-rose-50 p-8 text-center text-rose-700 dark:bg-rose-950/10">
          {error}
        </div>
      ) : (
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-[1.35rem] top-4 bottom-4 w-px bg-gradient-to-b from-blue-500/50 via-violet-500/40 to-cyan-500/50 md:left-8" />
          <ul className="space-y-4">
            {roadmap.map((item) => {
              const isOpen = open === item.week;
              const progress = progressFromStatus(item.status);
              return (
                <li key={item.id} className="relative pl-12 md:pl-16">
                  <span className="absolute left-2 top-5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-blue-500/40 bg-[var(--background)] text-xs font-bold text-blue-600 dark:text-cyan-300 md:left-4 md:h-9 md:w-9 md:text-sm">
                    {item.week}
                  </span>
                  <GlassCard className="overflow-hidden border border-[var(--border)] p-0">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : item.week)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-900/[0.03] dark:hover:bg-white/[0.03]"
                    >
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                          Week {item.week}
                        </p>
                        <h2 className="text-lg font-semibold">{item.title}</h2>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="hidden w-28 sm:block">
                          <div className="h-2 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800/80">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400"
                              initial={false}
                              animate={{ width: `${progress}%` }}
                              transition={{ type: "spring", stiffness: 120, damping: 20 }}
                            />
                          </div>
                          <p className="mt-1 text-right text-xs text-muted">{progress}%</p>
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
                              <h3 className="text-sm font-semibold text-muted">Status</h3>
                              <p className="mt-2 text-sm">{item.status}</p>
                            </div>
                            {item.description ? (
                              <div>
                                <h3 className="text-sm font-semibold text-muted">Plan</h3>
                                <p className="mt-2 text-sm text-muted">{item.description}</p>
                              </div>
                            ) : null}
                            <div className="flex flex-wrap gap-2 text-sm text-muted">
                              <span className="rounded-full border border-[var(--border)] px-3 py-1">Week {item.week}</span>
                              <span className="rounded-full border border-[var(--border)] px-3 py-1">{item.status}</span>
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
      )}
    </div>
  );
}
