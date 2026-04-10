"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Upload, FileText, TrendingUp, ListChecks } from "lucide-react";
import { toast } from "sonner";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { mockUser } from "@/lib/mock-data";

type Profile = {
  name: string;
  email: string;
  college: string | null;
  department: string | null;
  year: string | null;
  skills: string[];
  dreamCompanies: string[];
  readinessScore: number;
  tasksCompleted: number;
  streak: number;
  resumeFileName: string | null;
  resumeUploadedAt: string | null;
};

export default function ProfilePage() {
  const [fileName, setFileName] = useState<string | null>(null);
  const [college, setCollege] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [companies, setCompanies] = useState(mockUser.dreamCompanies.join(", "));
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [resumeUploadedAt, setResumeUploadedAt] = useState<string | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await fetch("/api/profile");
        const json = await response.json();
        if (!response.ok) throw new Error(json?.error || "Unable to fetch profile data");
        setProfile({
          name: json.name,
          email: json.email,
          college: json.college,
          department: json.department,
          year: json.year,
          skills: Array.isArray(json.skills)
            ? json.skills
            : json.skills
            ? json.skills.split(",").map((item: string) => item.trim()).filter(Boolean)
            : [],
          dreamCompanies: Array.isArray(json.dreamCompanies)
            ? json.dreamCompanies
            : json.dreamCompanies
            ? json.dreamCompanies.split(",").map((item: string) => item.trim()).filter(Boolean)
            : [],
          readinessScore: json.readinessScore ?? mockUser.readinessScore,
          tasksCompleted: json.tasksCompleted ?? mockUser.tasksCompleted,
          streak: json.streak ?? mockUser.streak,
          resumeFileName: json.resumeFileName ?? null,
          resumeUploadedAt: json.resumeUploadedAt ?? null,
        });
        if (json.dreamCompanies) {
          setCompanies(json.dreamCompanies.join(", "));
        }
        setCollege(json.college ?? "");
        setDepartment(json.department ?? "");
        setYear(json.year ?? "");
        setFileName(json.resumeFileName ?? null);
        setResumeUploadedAt(json.resumeUploadedAt ?? null);
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingProfile(false);
      }
    }

    loadProfile();
  }, []);

  async function uploadResume(file: File) {
    const formData = new FormData();
    formData.append("resume", file);
    setUploading(true);

    try {
      const response = await fetch("/api/resume", {
        method: "POST",
        body: formData,
      });
      const json = await response.json();
      if (!response.ok) throw new Error(json?.error || "Upload failed");
      setFileName(file.name);
      setResumeUploadedAt(json.uploadedAt || new Date().toISOString());
      setProfile((prev) =>
        prev
          ? {
              ...prev,
              resumeFileName: file.name,
              resumeUploadedAt: json.uploadedAt || new Date().toISOString(),
            }
          : prev,
      );
      toast.success("Resume uploaded successfully");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to upload resume");
    } finally {
      setUploading(false);
    }
  }

  async function savePreferences() {
    setSaving(true);

    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          college,
          department,
          year,
          dreamCompanies: companies,
        }),
      });

      const json = await response.json();
      if (!response.ok) throw new Error(json?.error || "Unable to save preferences");

      setProfile((prev) =>
        prev
          ? {
              ...prev,
              college,
              department,
              year,
              dreamCompanies: json.dreamCompanies,
            }
          : prev,
      );
      setCompanies(json.dreamCompanies.join(", "));
      toast.success("Preferences saved to backend");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save preferences");
    } finally {
      setSaving(false);
    }
  }

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.type !== "application/pdf") {
      toast.error("Please upload a PDF resume");
      return;
    }
    uploadResume(f);
  }

  const current = profile
    ? {
        ...mockUser,
        ...profile,
        skills: profile.skills,
        dreamCompanies: profile.dreamCompanies,
      }
    : mockUser;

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
          {fileName ? (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-xl border border-[var(--border)] bg-white/40 px-4 py-3 text-sm dark:bg-slate-900/40"
            >
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-blue-500" />
                <span className="truncate font-medium">{fileName}</span>
              </div>
              <div className="mt-2 text-xs text-muted">
                {uploading
                  ? "Uploading resume..."
                  : resumeUploadedAt
                  ? `Uploaded ${new Date(resumeUploadedAt).toLocaleString()}`
                  : "Upload complete"}
              </div>
            </motion.div>
          ) : !loadingProfile ? (
            <div className="mt-4 rounded-xl border border-[var(--border)] bg-white/40 px-4 py-3 text-sm text-muted dark:bg-slate-900/40">
              No resume uploaded yet.
            </div>
          ) : null}
        </GlassCard>

        <GlassCard className="border border-[var(--border)]">
          <h2 className="text-lg font-semibold">Progress stats</h2>
          <ul className="mt-4 space-y-4">
            <li className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm text-muted">
                <TrendingUp className="h-4 w-4" />
                Readiness
              </span>
              <span className="text-xl font-bold tabular-nums">{current.readinessScore}</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm text-muted">
                <ListChecks className="h-4 w-4" />
                Tasks done
              </span>
              <span className="text-xl font-bold tabular-nums">{current.tasksCompleted}</span>
            </li>
            <li className="flex items-center justify-between border-t border-[var(--border)] pt-4">
              <span className="text-sm text-muted">Streak</span>
              <span className="text-xl font-bold tabular-nums">{current.streak} days</span>
            </li>
          </ul>
        </GlassCard>
      </div>

      <GlassCard className="border border-[var(--border)]">
        <h2 className="text-lg font-semibold">Skills</h2>
        <p className="mt-1 text-sm text-muted">Parsed from resume + manual edits (backend).</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {current.skills.map((s) => (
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
        <Button className="mt-4" type="button" onClick={savePreferences} disabled={saving}>
          {saving ? "Saving..." : "Save preferences"}
        </Button>
      </GlassCard>

      <GlassCard className="border border-[var(--border)]">
        <h2 className="text-lg font-semibold">Account</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-muted">Name</p>
            <p className="mt-1 font-medium">{current.name}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted">Email</p>
            <p className="mt-1 font-medium">{current.email}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs font-medium text-muted">College</p>
            <Input
              className="mt-1"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              placeholder="Your college"
            />
          </div>
          <div>
            <p className="text-xs font-medium text-muted">Department</p>
            <Input
              className="mt-1"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              placeholder="Your department"
            />
          </div>
          <div>
            <p className="text-xs font-medium text-muted">Year</p>
            <Input
              className="mt-1"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="Your year"
            />
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
