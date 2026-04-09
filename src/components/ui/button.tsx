import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 disabled:pointer-events-none disabled:opacity-50",
          {
            "rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-5 py-2.5 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-violet-500/30 hover:brightness-110 active:scale-[0.98]":
              variant === "primary",
            "rounded-xl bg-slate-900/5 px-5 py-2.5 text-foreground dark:bg-white/10 dark:hover:bg-white/15":
              variant === "secondary",
            "rounded-xl px-4 py-2 text-muted hover:bg-slate-900/5 hover:text-foreground dark:hover:bg-white/10":
              variant === "ghost",
            "rounded-xl border border-[var(--border)] bg-transparent px-5 py-2.5 hover:bg-slate-900/5 dark:hover:bg-white/5":
              variant === "outline",
            "text-sm": size === "sm",
            "text-base": size === "md",
            "px-7 py-3 text-lg": size === "lg",
          },
          className,
        )}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
