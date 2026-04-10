"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Clock, Flame } from "lucide-react";
import { toast } from "sonner";
import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/utils";

type Task = {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadTasks() {
      try {
        const response = await fetch("/api/tasks");
        const json = await response.json();
        if (!response.ok) throw new Error(json?.error || "Unable to load tasks");
        setTasks(json);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load tasks");
      } finally {
        setLoading(false);
      }
    }

    loadTasks();
  }, []);

  const { done, total, pct } = useMemo(() => {
    const d = tasks.filter((t) => t.completed).length;
    return { done: d, total: tasks.length, pct: tasks.length ? Math.round((d / tasks.length) * 100) : 0 };
  }, [tasks]);

  async function toggle(id: string) {
    const prevTasks = tasks;
    const updatedTasks = tasks.map((t) => {
      if (t.id !== id) return t;
      const next = !t.completed;
      if (next) toast.success("Task completed — nice streak building!");
      return { ...t, completed: next };
    });

    setTasks(updatedTasks);

    try {
      const updated = updatedTasks.find((task) => task.id === id);
      if (!updated) throw new Error("Task not found");

      const response = await fetch("/api/tasks", {
        method: "PATCH",
        body: JSON.stringify({ id, completed: updated.completed }),
      });
      const json = await response.json();
      if (!response.ok) throw new Error(json?.error || "Unable to update task");
      setTasks((prev) => prev.map((task) => (task.id === id ? json : task)));
    } catch (err) {
      setTasks(prevTasks);
      toast.error(err instanceof Error ? err.message : "Unable to update task");
    }
  }

  async function createTask() {
    if (!newTitle.trim()) {
      toast.error("Task title is required");
      return;
    }

    setSaving(true);
    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        body: JSON.stringify({
          title: newTitle.trim(),
          description: newDescription.trim() || null,
        }),
      });
      const json = await response.json();
      if (!response.ok) throw new Error(json?.error || "Unable to create task");
      setTasks((prev) => [...prev, json]);
      setNewTitle("");
      setNewDescription("");
      toast.success("Task added successfully");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to create task");
    } finally {
      setSaving(false);
    }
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

      <GlassCard className="rounded-3xl border border-[var(--border)] p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">Add a new task</h2>
            <p className="mt-1 text-sm text-muted">Create backend-synced tasks for your daily workflow.</p>
          </div>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
          <div className="space-y-3">
            <input
              value={newTitle}
              onChange={(event) => setNewTitle(event.target.value)}
              placeholder="Task title"
              className="w-full rounded-2xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
            <textarea
              value={newDescription}
              onChange={(event) => setNewDescription(event.target.value)}
              placeholder="Optional description"
              rows={2}
              className="w-full resize-none rounded-2xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>
          <button
            type="button"
            onClick={createTask}
            disabled={saving}
            className="inline-flex h-12 items-center justify-center rounded-2xl bg-blue-500 px-5 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Adding..." : "Add task"}
          </button>
        </div>
      </GlassCard>

      {loading ? (
        <div className="rounded-3xl border border-[var(--border)] bg-white/70 p-8 text-center text-muted dark:bg-slate-950/50">
          Loading tasks from the backend...
        </div>
      ) : error ? (
        <div className="rounded-3xl border border-rose-500/20 bg-rose-50 p-8 text-center text-rose-700 dark:bg-rose-950/10">
          {error}
        </div>
      ) : (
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
                    <div>
                      <h2
                        className={cn(
                          "text-base font-semibold leading-snug",
                          task.completed && "text-muted line-through",
                        )}
                      >
                        {task.title}
                      </h2>
                      {task.description ? (
                        <p className="mt-2 text-sm text-muted">{task.description}</p>
                      ) : null}
                    </div>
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
                  <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                    <span className="rounded-lg bg-slate-200/80 px-2.5 py-1 text-xs font-semibold dark:bg-slate-800/80">
                      Backend task
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {task.completed ? "Completed" : "Incomplete"}
                    </span>
                  </div>
                </GlassCard>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
