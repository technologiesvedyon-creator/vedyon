"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        mounted
          ? `Switch to ${theme === "light" ? "dark" : "light"} theme`
          : "Toggle color theme"
      }
      className={cn(
        "inline-flex items-center justify-center gap-2 h-10 px-3 border border-nav-border text-nav-text hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        className
      )}
    >
      {mounted && theme === "dark" ? (
        <>
          <Sun className="w-4 h-4" aria-hidden="true" />
          <span className="font-mono text-[0.68rem] tracking-widest uppercase hidden sm:inline">
            Light
          </span>
        </>
      ) : (
        <>
          <Moon className="w-4 h-4" aria-hidden="true" />
          <span className="font-mono text-[0.68rem] tracking-widest uppercase hidden sm:inline">
            Dark
          </span>
        </>
      )}
    </button>
  );
}
