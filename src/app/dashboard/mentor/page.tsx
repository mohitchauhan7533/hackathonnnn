"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, User } from "lucide-react";
import { toast } from "sonner";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { mentorSuggestions, mockUser } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Msg = { id: string; role: "user" | "assistant"; text: string };

const welcome: Msg = {
  id: "0",
  role: "assistant",
  text: `Hi ${mockUser.name.split(" ")[0]} — I'm your Mentoro coach. I already know your target companies (${mockUser.dreamCompanies.slice(0, 2).join(", ")}) and top skills. Ask me anything about DSA, interviews, or your roadmap.`,
};

export default function MentorPage() {
  const [messages, setMessages] = useState<Msg[]>([welcome]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  function send(text?: string) {
    const t = (text ?? input).trim();
    if (!t) return;
    const userMsg: Msg = { id: crypto.randomUUID(), role: "user", text: t };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    toast.message("Demo reply — connect OpenAI API for real responses");

    const reply: Msg = {
      id: crypto.randomUUID(),
      role: "assistant",
      text:
        "This is a frontend-only placeholder. With the backend, I'd use your resume, skill gaps, and goals to suggest the next three focus areas and a seven-day micro-plan.",
    };
    setTimeout(() => {
      setMessages((m) => [...m, reply]);
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 600);
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col" style={{ minHeight: "calc(100vh - 8rem)" }}>
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          AI <span className="gradient-text">Mentor</span>
        </h1>
        <p className="mt-2 text-muted">
          ChatGPT-style interface with suggested prompts. Wire your API to pass profile + resume context.
        </p>
      </div>

      <GlassCard className="flex flex-1 flex-col border border-[var(--border)] p-0">
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold">Mentoro Mentor</p>
            <p className="text-xs text-muted">Context-aware · demo mode</p>
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5" style={{ maxHeight: "min(55vh, 520px)" }}>
          <AnimatePresence initial={false}>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn("flex gap-3", m.role === "user" ? "justify-end" : "justify-start")}
              >
                {m.role === "assistant" && (
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-600 dark:text-violet-300">
                    <Sparkles className="h-4 w-4" />
                  </span>
                )}
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm",
                    m.role === "user"
                      ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white"
                      : "border border-[var(--border)] bg-white/60 dark:bg-slate-950/50",
                  )}
                >
                  <p className="whitespace-pre-wrap">{m.text}</p>
                </div>
                {m.role === "user" && (
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-600 dark:text-cyan-300">
                    <User className="h-4 w-4" />
                  </span>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={bottomRef} />
        </div>

        <div className="border-t border-[var(--border)] p-4 sm:p-5">
          <p className="mb-2 text-xs font-medium text-muted">Suggested prompts</p>
          <div className="mb-4 flex flex-wrap gap-2">
            {mentorSuggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="rounded-full border border-[var(--border)] bg-white/40 px-3 py-1.5 text-xs font-medium transition hover:bg-white/70 dark:bg-slate-900/40 dark:hover:bg-slate-800/60"
              >
                {s}
              </button>
            ))}
          </div>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask your mentor…"
              className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-white/60 px-4 py-3 text-sm dark:bg-slate-950/40"
            />
            <Button type="submit" className="shrink-0 px-4">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </GlassCard>
    </div>
  );
}
