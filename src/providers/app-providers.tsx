"use client";

import { ThemeProvider } from "@/providers/theme-provider";
import { Toaster } from "sonner";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      {children}
      <Toaster
        position="top-center"
        toastOptions={{
          classNames: {
            toast:
              "glass-card border border-white/10 bg-white/80 text-slate-900 dark:bg-slate-900/80 dark:text-slate-100",
          },
        }}
      />
    </ThemeProvider>
  );
}
