"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Map,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";

const features = [
  {
    title: "Resume Analysis",
    desc: "Instant scoring with actionable improvements tailored to your goals.",
    icon: BarChart3,
  },
  {
    title: "Skill Gap Detection",
    desc: "See exactly what to learn next — prioritized by role and timeline.",
    icon: Target,
  },
  {
    title: "Readiness Score",
    desc: "One number that blends skills, DSA, projects, and task consistency.",
    icon: Zap,
  },
  {
    title: "Personalized Roadmap",
    desc: "Weekly plans and daily tasks that adapt as you progress.",
    icon: Map,
  },
  {
    title: "AI Mentor Chat",
    desc: "Context-aware guidance using your profile, resume, and targets.",
    icon: Bot,
  },
];

const testimonials = [
  {
    quote: "Mentoro turned my vague anxiety into a clear 6-week plan. I finally knew what to do every day.",
    name: "Priya S.",
    role: "CS · Placed at fintech startup",
  },
  {
    quote: "The readiness score and leaderboard kept me accountable without feeling toxic competitive.",
    name: "Marcus T.",
    role: "IT · Return offer + externship",
  },
];

const fade = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function LandingPage() {
  return (
    <div className="mesh-bg min-h-screen">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/65 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="text-lg font-semibold tracking-tight">Mentoro</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-muted md:flex">
            <a href="#features" className="hover:text-foreground">
              Features
            </a>
            <a href="#demo" className="hover:text-foreground">
              Demo
            </a>
            <a href="#testimonials" className="hover:text-foreground">
              Stories
            </a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <Link
              href="/login"
              className="hidden text-sm font-medium text-muted hover:text-foreground sm:inline"
            >
              Log in
            </Link>
            <Link href="/signup">
              <Button size="sm" className="hidden sm:inline-flex">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:pt-28">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.15),transparent_55%)]" />
          <div className="relative mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/40 px-4 py-1.5 text-xs font-medium text-muted backdrop-blur-md dark:bg-slate-900/40"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
              </span>
              AI-powered placement coaching
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.08]"
            >
              Your Personal{" "}
              <span className="gradient-text">AI Placement Mentor</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mx-auto mt-6 max-w-2xl text-lg text-muted sm:text-xl"
            >
              From confusion to clarity — get placed with confidence. Analyze your resume, close skill gaps,
              and ship consistent progress with a mentor that knows your story.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <Link href="/signup">
                <Button size="lg" className="w-full min-w-[200px] sm:w-auto">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="#demo">
                <Button variant="outline" size="lg" className="w-full min-w-[200px] sm:w-auto">
                  View Demo
                </Button>
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="relative mx-auto mt-16 max-w-5xl"
          >
            <div className="gradient-border rounded-[1.25rem] p-px shadow-2xl shadow-blue-500/10">
              <GlassCard className="overflow-hidden rounded-[1.2rem] border-0 bg-white/50 p-0 dark:bg-slate-950/50">
                <div className="grid gap-0 md:grid-cols-3">
                  <div className="border-b border-[var(--border)] p-6 md:border-b-0 md:border-r">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">Readiness</p>
                    <p className="mt-2 text-4xl font-bold gradient-text">78</p>
                    <p className="mt-1 text-sm text-muted">+6 this week</p>
                  </div>
                  <div className="border-b border-[var(--border)] p-6 md:border-b-0 md:border-r">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">Resume</p>
                    <p className="mt-2 text-4xl font-bold">84</p>
                    <p className="mt-1 text-sm text-muted">Strong projects section</p>
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">Streak</p>
                    <p className="mt-2 text-4xl font-bold">12 days</p>
                    <p className="mt-1 text-sm text-muted">Keep the momentum</p>
                  </div>
                </div>
                <div className="border-t border-[var(--border)] bg-slate-900/[0.03] px-6 py-4 dark:bg-white/[0.03]">
                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> Skill gaps mapped
                    </span>
                    <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> Roadmap Week 2 active
                    </span>
                    <span className="text-muted">AI Mentor online</span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </motion.div>
        </section>

        <section id="features" className="scroll-mt-24 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <motion.h2
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={fade}
              custom={0}
              className="text-center text-3xl font-bold sm:text-4xl"
            >
              Everything you need to go{" "}
              <span className="gradient-text">placement-ready</span>
            </motion.h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted">
              A focused toolkit inspired by how top teams ship — clarity, momentum, and measurable progress.
            </p>
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-40px" }}
                  variants={fade}
                  custom={i + 1}
                >
                  <GlassCard className="group h-full transition-transform duration-300 hover:-translate-y-1">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/20 via-violet-600/15 to-cyan-500/20 text-blue-600 dark:text-cyan-300">
                      <f.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{f.desc}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="demo" className="scroll-mt-24 px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <GlassCard className="relative overflow-hidden">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
              <div className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-cyan-500/15 blur-3xl" />
              <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
                <div>
                  <h2 className="text-2xl font-bold sm:text-3xl">See the product in action</h2>
                  <p className="mt-3 text-muted">
                    Explore the dashboard with mock data — roadmap, tasks, leaderboard, and AI mentor chat are
                    all wired for a premium first impression.
                  </p>
                  <ul className="mt-6 space-y-3 text-sm">
                    {["Weekly roadmap with expandable weeks", "Daily tasks with satisfying completions", "Gamified leaderboard & badges"].map(
                      (t) => (
                        <li key={t} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                          {t}
                        </li>
                      ),
                    )}
                  </ul>
                  <Link href="/dashboard" className="mt-8 inline-block">
                    <Button>
                      Open dashboard demo
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
                <div className="rounded-2xl border border-[var(--border)] bg-gradient-to-br from-slate-900/5 to-slate-900/0 p-6 dark:from-white/5">
                  <div className="space-y-3 font-mono text-xs text-muted">
                    <p className="text-foreground">&gt; mentoro.analyze(resume.pdf)</p>
                    <p>→ Score: 84 · Gaps: DSA-advanced, System design</p>
                    <p className="text-foreground">&gt; mentoro.roadmap(targets=[...])</p>
                    <p>→ 4-week plan generated · 18 tasks queued</p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        <section id="testimonials" className="scroll-mt-24 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-3xl font-bold">Loved by focused builders</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <GlassCard>
                    <p className="text-lg leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                    <p className="mt-4 font-semibold">{t.name}</p>
                    <p className="text-sm text-muted">{t.role}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] px-4 py-12 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-blue-500" />
            <span className="font-semibold">Mentoro</span>
          </div>
          <p className="text-center text-sm text-muted sm:text-left">
            © {new Date().getFullYear()} Mentoro. Built for students who want momentum, not noise.
          </p>
          <div className="flex gap-6 text-sm text-muted">
            <a href="#features" className="hover:text-foreground">
              Features
            </a>
            <Link href="/login" className="hover:text-foreground">
              Log in
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
