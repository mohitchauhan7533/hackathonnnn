"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, FileText, TrendingUp, ListChecks } from "lucide-react";
import { toast } from "sonner";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockUser } from "@/lib/mock-data";

export default function ProfilePage() {
  const [fileName, setFileName] = useState<string | null>(null);
  const [companies, setCompanies] = useState(mockUser.dreamCompanies.join(", "));

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.type !== "application/pdf") {
      toast.error("Please upload a PDF resume");
      return;
    }
    setFileName(f.name);
    toast.success("PDF selected — extraction runs on the backend");
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Your <span className="gradient-text">profile</span>
        </h1>
        <p className="mt-2 text-muted">
          Resume upload, skills, and dream companies — all demo UI until storage and parsing are connected.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassCard className="border border-[var(--border)] lg:col-span-2">
          <h2 className="text-lg font-semibold">Resume (PDF)</h2>
          <p className="mt-1 text-sm text-muted">
            Upload flows to extraction → OpenAI analysis → scores on your dashboard.
          </p>
          <label className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[var(--border)] bg-slate-900/[0.02] px-6 py-14 transition hover:border-blue-500/40 hover:bg-blue-500/[0.03] dark:bg-white/[0.02]">
            <input type="file" accept="application/pdf" className="hidden" onChange={onFile} />
            <Upload className="h-10 w-10 text-muted" />
            <p className="mt-3 text-sm font-medium">Drop PDF or click to browse</p>
            <p className="mt-1 text-xs text-muted">Max 10MB · pdfplumber / PyMuPDF on the server</p>
          </label>
          {fileName && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-white/40 px-4 py-3 text-sm dark:bg-slate-900/40"
            >
              <FileText className="h-4 w-4 text-blue-500" />
              <span className="truncate font-medium">{fileName}</span>
            </motion.div>
          )}
        </GlassCard>

        <GlassCard className="border border-[var(--border)]">
          <h2 className="text-lg font-semibold">Progress stats</h2>
          <ul className="mt-4 space-y-4">
            <li className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm text-muted">
                <TrendingUp className="h-4 w-4" />
                Readiness
              </span>
              <span className="text-xl font-bold tabular-nums">{mockUser.readinessScore}</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm text-muted">
                <ListChecks className="h-4 w-4" />
                Tasks done
              </span>
              <span className="text-xl font-bold tabular-nums">{mockUser.tasksCompleted}</span>
            </li>
            <li className="flex items-center justify-between border-t border-[var(--border)] pt-4">
              <span className="text-sm text-muted">Streak</span>
              <span className="text-xl font-bold tabular-nums">{mockUser.streak} days</span>
            </li>
          </ul>
        </GlassCard>
      </div>

      <GlassCard className="border border-[var(--border)]">
        <h2 className="text-lg font-semibold">Skills</h2>
        <p className="mt-1 text-sm text-muted">Parsed from resume + manual edits (backend).</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {mockUser.skills.map((s) => (
            <span
              key={s}
              className="rounded-xl border border-[var(--border)] bg-gradient-to-r from-blue-600/10 via-violet-600/5 to-cyan-500/10 px-4 py-2 text-sm font-medium"
            >
              {s}
            </span>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="border border-[var(--border)]">
        <h2 className="text-lg font-semibold">Dream companies</h2>
        <p className="mt-1 text-sm text-muted">Comma-separated for now; becomes multi-select with APIs later.</p>
        <Input
          className="mt-4"
          value={companies}
          onChange={(e) => setCompanies(e.target.value)}
          placeholder="Stripe, Linear, …"
        />
        <Button className="mt-4" type="button" onClick={() => toast.success("Saved locally (demo)")}>
          Save preferences
        </Button>
      </GlassCard>

      <GlassCard className="border border-[var(--border)]">
        <h2 className="text-lg font-semibold">Account</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-muted">Name</p>
            <p className="mt-1 font-medium">{mockUser.name}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted">Email</p>
            <p className="mt-1 font-medium">{mockUser.email}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted">College</p>
            <p className="mt-1 font-medium">{mockUser.college}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted">Department / Year</p>
            <p className="mt-1 font-medium">
              {mockUser.department} · {mockUser.year}
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
