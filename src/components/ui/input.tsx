import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type = "text", ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "w-full rounded-xl border border-[var(--border)] bg-white/60 px-4 py-3 text-sm text-foreground shadow-inner backdrop-blur-sm transition focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-950/40",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";
